const { randomUUID, createHash } = require('node:crypto');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const { erpProducts } = require('./productDefaults');
const { parsePhoto } = require('./clientDirectory');
const { uploadDataImages } = require('./cloudinaryStorage');
const defaultPortfolio = require('../frontend/src/data/portfolioProjects.json');
const defaultPortfolioById = new Map(defaultPortfolio.map(project => [project.id, project]));
const defaultProductIds = new Set(erpProducts.map(product => product.id));
const defaultPlans = require('../frontend/src/data/defaultPricingPlans.json').en;
const defaultsByKind = {
  portfolio: defaultPortfolioById,
  plan: new Map(defaultPlans.map(plan => [plan.id, plan])),
};
const { readPublishedEntries, addPublishedEntry, changePublishedEntry, getProductOverrides } = require('./store');
const { getPortfolioLinks, clearPortfolioLink } = require('./siteSettings');

const PublishedEntry = mongoose.model('PublishedEntry', new mongoose.Schema({
  kind: { type: String, required: true, index: true },
  entry: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true }));

const portfolioCategories = new Set(['mobile-shop', 'hardware', 'salon', 'membership', 'retail', 'custom']);

function text(value, label, { required = false, max = 200 } = {}) {
  const result = typeof value === 'string' ? value.trim() : '';
  if ((required && !result) || result.length > max) throw new TypeError(`Enter ${label} (up to ${max} characters).`);
  return result;
}

function lines(value, label, required = false) {
  return [...new Set(text(value, label, { required, max: 4000 }).split(/\r?\n/).map(item => item.trim()).filter(Boolean))];
}

function link(value, label, { required = false, local = false } = {}) {
  const result = text(value, label, { required, max: 2048 });
  if (!result) return '';
  if (local && /^\/(?!\/)[^\\\s]+$/.test(result)) return result;
  if (URL.canParse(result)) {
    const url = new URL(result);
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url.href;
  }
  throw new TypeError(`Enter a valid HTTP or HTTPS URL for ${label}.`);
}

function catalogImage(value, label, required = false) {
  if (typeof value === 'string' && /^data:/i.test(value)) {
    parsePhoto(value);
    return value;
  }
  return link(value, label, { local: true, required });
}

function price(value, label, allowDecimals = false) {
  const amount = Number(value);
  if (!['string', 'number'].includes(typeof value) || !String(value).trim() ||
      !Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000 ||
      (!allowDecimals && !Number.isInteger(amount))) throw new TypeError(`Enter a valid ${label}.`);
  return amount;
}

function product(body, id, editingId) {
  const required = { required: true };
  return {
    id: editingId ?? `product-${id}`,
    name: text(body.name, 'a product name', required),
    subtitle: text(body.subtitle, 'a subtitle', required),
    category: text(body.category, 'a category', required),
    badge: text(body.badge, 'a badge'),
    tagline: text(body.tagline, 'a card description', { required: true, max: 500 }),
    fullDescription: text(body.fullDescription, 'a detailed description', { required: true, max: 4000 }),
    image: catalogImage(body.image, 'the product image', !editingId),
    demoUrl: /^#[a-z0-9_-]+$/i.test(body.demoUrl) ? body.demoUrl : link(body.demoUrl, 'the live demo'),
    features: lines(body.features, 'at least one feature', true),
    audience: lines(body.audience, 'target audiences'),
    techStack: lines(body.techStack, 'the technology stack', true),
    priceLKR: price(body.priceLKR, 'LKR price'),
    priceUSD: price(body.priceUSD, 'USD price', true),
    ...(!editingId && { rating: 0, reviewsCount: 0 }),
  };
}

function portfolio(body, id) {
  const required = { required: true };
  const title = text(body.title, 'a project title', required);
  const categoryId = body.categoryId;
  if (!portfolioCategories.has(categoryId)) throw new TypeError('Choose a portfolio category.');
  const coverImage = catalogImage(body.coverImage, 'the cover image', true);
  const features = lines(body.features, 'at least one feature', true);
  const quote = text(body.quote, 'a testimonial', { max: 1500 });
  const uploads = body.galleryUploads ?? [];
  if (!Array.isArray(uploads) || uploads.length > 8) throw new TypeError('Upload up to eight gallery photos.');
  const imageSources = [
    ...lines(body.gallery, 'gallery URLs').map(value => link(value, 'a gallery image', { local: true })),
    ...uploads.map(value => catalogImage(value, 'a gallery photo', true)),
  ];
  const gallery = [...new Set(imageSources)].filter(src => src !== coverImage).map(src => ({ src, alt: title }));
  const coverImageAlt = text(body.coverImageAlt, 'cover image alt text') || title;
  const overview = text(body.overview, 'a project overview', { required: true, max: 4000 });
  return {
    id: `project-${id}`, slug: `project-${id}`, title, categoryId, coverImage, coverImageAlt, features,
    subtitle: text(body.subtitle, 'a subtitle', required),
    description: overview,
    company: {
      name: text(body.companyName, 'a client company name', required),
      location: text(body.location, 'a location', required),
      logo: catalogImage(body.companyLogo, 'the company logo'),
    },
    testimonial: quote ? {
      quote, clientName: text(body.clientName, 'a testimonial author', required),
      designation: text(body.designation, 'the author’s position'),
      avatar: catalogImage(body.avatar, 'the author photo'),
      rating: /^[1-5]$/.test(String(body.rating)) ? Number(body.rating) : 5,
    } : null,
    websiteUrl: link(body.websiteUrl, 'the client website'),
    detailsUrl: link(body.detailsUrl, 'the case study details') || undefined,
    caseStudy: {
      overview,
      result: text(body.result, 'the project result', { required: true, max: 4000 }),
      solution: text(body.solution, 'the project solution', { required: true, max: 4000 }),
      requirements: lines(body.requirements, 'client requirements'),
      services: lines(body.services, 'services provided'),
      gallery: [{ src: coverImage, alt: coverImageAlt }, ...gallery],
      keyFeatures: features,
      impact: [],
    },
    isPublished: true,
  };
}

function plan(body, id) {
  const displayName = text(body.displayName, 'a plan name', { required: true });
  const productId = text(body.productId, 'a product ID', { max: 128 });
  if (productId && !/^[a-z0-9][a-z0-9_-]*$/i.test(productId)) throw new TypeError('Choose a valid product.');
  const offset = Number(body.priceOffsetLKR);
  if (body.priceType === 'offset' && (!String(body.priceOffsetLKR ?? '').trim() || !Number.isInteger(offset) || offset < 0 || offset > 1_000_000_000)) {
    throw new TypeError('Enter a valid amount to add to the product price.');
  }
  if (!['fixed', 'offset', 'quote'].includes(body.priceType)) throw new TypeError('Choose a price type.');
  return {
    id: `plan-${id}`, name: displayName.toUpperCase(), displayName,
    emoji: text(body.emoji, 'an icon', { max: 12 }) || '📦',
    tagline: text(body.tagline, 'a short description', { required: true, max: 500 }),
    productId,
    priceLKR: body.priceType === 'fixed' ? price(body.priceLKR, 'LKR price') : null,
    priceOffsetLKR: body.priceType === 'offset' ? offset : null,
    features: lines(body.features, 'at least one feature', true),
    support: text(body.support, 'support details'),
    popular: body.popular === true,
    published: true,
  };
}

const templates = { portfolio, plan, product };

const prefixes = { portfolio: 'project', plan: 'plan', product: 'product' };
const uuidPattern = '[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}';

function isManagedId(kind, id) {
  if (kind === 'product') return /^[a-z0-9][a-z0-9_-]{0,127}$/i.test(id);
  if (defaultsByKind[kind]?.has(id)) return true;
  return new RegExp(`^${prefixes[kind]}-${uuidPattern}$`).test(id);
}

function buildEntry(kind, body, id) {
  if (!Object.hasOwn(templates, kind)) throw new TypeError('Unknown publishing template.');
  const original = defaultsByKind[kind]?.get(id);
  const entry = templates[kind](body || {}, id && !original ? id.slice(prefixes[kind].length + 1) : randomUUID(), id);
  if (!original) return entry;
  return { ...entry, id: original.id, ...(original.slug && { slug: original.slug }) };
}

async function prepareEntryImages(kind, entry) {
  return uploadDataImages(entry, `raxwo/${kind === 'portfolio' ? 'portfolio' : kind === 'product' ? 'products' : 'pricing'}`);
}

async function listEntries(kind) {
  let entries = readPublishedEntries(kind);
  if (mongoose.connection.readyState === 1) {
    const existingIds = new Set((await PublishedEntry.find({ kind }, { 'entry.id': 1 }).lean()).map(document => document.entry?.id));
    const missing = entries.filter(entry => !existingIds.has(entry.id));
    if (missing.length) {
      await Promise.all(missing.map(entry => PublishedEntry.updateOne(
        { kind, 'entry.id': entry.id }, { $setOnInsert: { entry } }, { upsert: true },
      )));
    }
    const documents = await PublishedEntry.find({ kind }).sort({ createdAt: 1, _id: 1 }).lean();
    entries = documents.map(document => document.entry);
  }
  if (!defaultsByKind[kind]) return entries;
  const merged = new Map(defaultsByKind[kind]);
  for (const entry of entries) merged.set(entry.id, entry);
  const active = [...merged.values()].filter(entry => entry.isPublished !== false);
  if (kind !== 'portfolio') return active;
  const links = await getPortfolioLinks();
  return active.map(entry => {
    const saved = links[entry.id];
    const overrides = typeof saved === 'string' ? { detailsUrl: saved } : saved;
    return { ...entry, ...overrides };
  });
}

function listFallbackProducts() {
  const products = new Map(erpProducts.map(product => [product.id, product]));
  for (const entry of readPublishedEntries('product')) products.set(entry.id, entry);
  const overrides = getProductOverrides();
  return [...products.values()]
    .filter(product => product.isPublished !== false)
    .map(product => ({ ...product, ...overrides[product.id] }));
}

async function listManagedEntries(kind) {
  if (kind === 'product') {
    if (mongoose.connection.readyState !== 1) return listFallbackProducts();
    const legacy = readPublishedEntries('product');
    for (const entry of legacy) {
      await Product.updateOne({ id: entry.id }, { $setOnInsert: entry }, { upsert: true });
    }
    return Product.find({ isPublished: { $ne: false } }).sort({ createdAt: 1, _id: 1 }).lean();
  }
  return listEntries(kind);
}

async function publishEntry(kind, entry) {
  if (mongoose.connection.readyState !== 1) return addPublishedEntry(kind, entry);
  if (kind === 'product') await Product.create(entry);
  else await PublishedEntry.create({ kind, entry });
  return true;
}

async function changeProduct(id, replacement) {
  if (mongoose.connection.readyState === 1) {
    const updates = replacement ?? { isPublished: false };
    const product = await Product.findOneAndUpdate(
      { id, isPublished: { $ne: false } }, { $set: updates }, { new: true, runValidators: true },
    ).lean();
    if (!product) return 'missing';
    if (replacement) Object.assign(replacement, product);
    return 'saved';
  }

  const previous = listFallbackProducts().find(product => product.id === id);
  if (!previous) return 'missing';
  if (replacement) Object.assign(replacement, { ...previous, ...replacement });
  if (defaultProductIds.has(id)) {
    return changePublishedEntry('product', id, replacement ?? { id, isPublished: false }, true);
  }
  return changePublishedEntry('product', id, replacement);
}

async function changeEntry(kind, id, replacement) {
  if (kind === 'product') return changeProduct(id, replacement);
  const builtIn = defaultsByKind[kind]?.has(id);
  if (kind === 'portfolio' && replacement) {
    const previous = (await listEntries(kind)).find(entry => entry.id === id);
    if (!previous) return 'missing';
    const { gallery, ...study } = replacement.caseStudy;
    const previousGallery = previous.caseStudy.gallery;
    Object.assign(replacement, {
      ...previous,
      ...replacement,
      caseStudy: {
        ...previous.caseStudy,
        ...study,
        impact: previous.caseStudy.impact,
        keyFeatures: builtIn ? previous.caseStudy.keyFeatures : study.keyFeatures,
        gallery: gallery.map((image, index) => index === 0 ? image : previousGallery.find(item => item.src === image.src) ?? image),
      },
    });
  }

  if (builtIn) {
    if (kind === 'plan' && !(await listEntries(kind)).some(plan => plan.id === id)) return 'missing';
    const entry = replacement ?? { id, isPublished: false };
    if (mongoose.connection.readyState !== 1) return changePublishedEntry(kind, id, entry, true);
    const key = createHash('sha256').update(`${kind}-default:${id}`).digest('hex').slice(0, 24);
    await PublishedEntry.updateOne({ _id: key, kind }, { $set: { entry } }, { upsert: true });
    if (kind === 'portfolio') await clearPortfolioLink(id);
    return 'saved';
  }

  if (mongoose.connection.readyState !== 1) return changePublishedEntry(kind, id, replacement);

  const query = { kind, 'entry.id': id };
  const result = replacement
    ? await PublishedEntry.updateOne(query, { $set: { entry: replacement } }, { runValidators: true })
    : await PublishedEntry.deleteOne(query);
  if (!(replacement ? result.matchedCount : result.deletedCount)) return 'missing';
  if (kind === 'portfolio') await clearPortfolioLink(id);
  return 'saved';
}

module.exports = { buildEntry, prepareEntryImages, isManagedId, listEntries, listManagedEntries, listFallbackProducts, publishEntry, changeEntry };
