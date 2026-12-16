const { randomUUID } = require('node:crypto');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const { readPublishedEntries, addPublishedEntry, changePublishedEntry, getProductOverrides, getPortfolioLinks, clearPortfolioLink } = require('./store');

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

function price(value, label, allowDecimals = false) {
  const amount = Number(value);
  if (!['string', 'number'].includes(typeof value) || !String(value).trim() ||
      !Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000 ||
      (!allowDecimals && !Number.isInteger(amount))) throw new TypeError(`Enter a valid ${label}.`);
  return amount;
}

function product(body, id) {
  const required = { required: true };
  return {
    id: `product-${id}`,
    name: text(body.name, 'a product name', required),
    subtitle: text(body.subtitle, 'a subtitle', required),
    category: text(body.category, 'a category', required),
    badge: text(body.badge, 'a badge'),
    tagline: text(body.tagline, 'a card description', { required: true, max: 500 }),
    fullDescription: text(body.fullDescription, 'a detailed description', { required: true, max: 4000 }),
    image: link(body.image, 'the product image', { required: true, local: true }),
    demoUrl: link(body.demoUrl, 'the live demo'),
    features: lines(body.features, 'at least one feature', true),
    audience: lines(body.audience, 'target audiences'),
    techStack: lines(body.techStack, 'the technology stack', true),
    priceLKR: price(body.priceLKR, 'LKR price'),
    priceUSD: price(body.priceUSD, 'USD price', true),
    rating: 0,
    reviewsCount: 0,
  };
}

function portfolio(body, id) {
  const required = { required: true };
  const title = text(body.title, 'a project title', required);
  const categoryId = body.categoryId;
  if (!portfolioCategories.has(categoryId)) throw new TypeError('Choose a portfolio category.');
  const coverImage = link(body.coverImage, 'the cover image', { required: true, local: true });
  const features = lines(body.features, 'at least one feature', true);
  const quote = text(body.quote, 'a testimonial', { max: 1500 });
  const gallery = lines(body.gallery, 'gallery URLs')
    .map(value => ({ src: link(value, 'a gallery image', { local: true }), alt: title }));
  const coverImageAlt = text(body.coverImageAlt, 'cover image alt text') || title;
  const overview = text(body.overview, 'a project overview', { required: true, max: 4000 });
  return {
    id: `project-${id}`, slug: `project-${id}`, title, categoryId, coverImage, coverImageAlt, features,
    subtitle: text(body.subtitle, 'a subtitle', required),
    description: overview,
    company: {
      name: text(body.companyName, 'a client company name', required),
      location: text(body.location, 'a location', required),
      logo: link(body.companyLogo, 'the company logo', { local: true }),
    },
    testimonial: quote ? {
      quote, clientName: text(body.clientName, 'a testimonial author', required),
      designation: text(body.designation, 'the author’s position'),
      avatar: link(body.avatar, 'the author photo', { local: true }),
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
  if (!['fixed', 'quote'].includes(body.priceType)) throw new TypeError('Choose a price type.');
  return {
    id: `plan-${id}`, name: displayName.toUpperCase(), displayName,
    emoji: text(body.emoji, 'an icon', { max: 12 }) || '📦',
    tagline: text(body.tagline, 'a short description', { required: true, max: 500 }),
    priceLKR: body.priceType === 'quote' ? null : price(body.priceLKR, 'LKR price'),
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
  return new RegExp(`^${prefixes[kind]}-${uuidPattern}$`).test(id);
}

function buildEntry(kind, body, id) {
  if (!Object.hasOwn(templates, kind)) throw new TypeError('Unknown publishing template.');
  return templates[kind](body || {}, id ? id.slice(prefixes[kind].length + 1) : randomUUID());
}

async function listEntries(kind) {
  if (mongoose.connection.readyState === 1) {
    const documents = await PublishedEntry.find({ kind }).sort({ createdAt: 1, _id: 1 }).lean();
    return documents.map(document => document.entry);
  }
  return readPublishedEntries(kind);
}

async function listManagedEntries(kind) {
  if (kind === 'product') {
    if (mongoose.connection.readyState === 1) {
      return Product.find({ id: { $regex: `^product-${uuidPattern}$` } }).sort({ createdAt: 1 }).lean();
    }
    const overrides = getProductOverrides();
    return readPublishedEntries(kind).map(entry => ({ ...entry, ...overrides[entry.id] }));
  }
  const entries = await listEntries(kind);
  if (kind !== 'portfolio') return entries;
  const links = getPortfolioLinks();
  return entries.map(entry => ({ ...entry, detailsUrl: links[entry.id] ?? entry.detailsUrl }));
}

async function publishEntry(kind, entry) {
  if (mongoose.connection.readyState !== 1) return addPublishedEntry(kind, entry);
  if (kind === 'product') await Product.create(entry);
  else await PublishedEntry.create({ kind, entry });
  return true;
}

async function changeEntry(kind, id, replacement) {
  if (mongoose.connection.readyState !== 1) return changePublishedEntry(kind, id, replacement);

  const model = kind === 'product' ? Product : PublishedEntry;
  const query = kind === 'product' ? { id } : { kind, 'entry.id': id };
  const updates = kind === 'product' ? replacement : { entry: replacement };
  const result = replacement
    ? await model.updateOne(query, { $set: updates }, { runValidators: true })
    : await model.deleteOne(query);
  if (!(replacement ? result.matchedCount : result.deletedCount)) return 'missing';
  if (kind === 'portfolio') clearPortfolioLink(id);
  return 'saved';
}

module.exports = { buildEntry, isManagedId, listEntries, listManagedEntries, publishEntry, changeEntry };
