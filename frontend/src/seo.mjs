import { isPublicEntryId, jobPath, productPath, routePath } from './routes.js';

export const siteOrigin = 'https://www.raxwo.lk';
export const siteName = 'Raxwo';
export const companyJobsApi = 'https://manage.raxwo.net/api';
const shareImage = `${siteOrigin}/raxwo-badge.png`;
const absolute = path => `${siteOrigin}${path}`;

// Titles and descriptions describe the English content served at each public URL.
export const publicPages = {
  home: ['Home', 'Raxwo | ERP & POS Software Solutions in Sri Lanka', 'Explore ready-made ERP and POS software from Raxwo for Sri Lankan businesses. Browse industry-specific products, pricing, and customization options.'],
  services: ['Services', 'Software Development & Digital Services | Raxwo', 'Explore Raxwo’s custom software development, creative design, and digital marketing services for businesses.'],
  'development-hub': ['Development Hub', 'Custom Software, Web & App Development | Raxwo', 'Build websites, online stores, mobile apps, or custom ERP and POS systems with Raxwo’s Development Hub.'],
  'creative-design-studio': ['Creative & Design Studio', 'UI/UX, Branding & Creative Design | Raxwo', 'Explore UI/UX, brand identity, and graphic design services for websites, apps, and customer communications.'],
  'marketing-lab': ['Marketing Lab', 'Digital Marketing, SEO & Social Media | Raxwo', 'Plan digital campaigns, improve website visibility, and track enquiries and sales with the Raxwo Marketing Lab.'],
  products: ['Software Products', 'Ready-Made ERP & POS Software | Raxwo', 'Browse Raxwo’s ERP and POS software for mobile shops, retailers, restaurants, salons, and other businesses by industry and features.'],
  pricing: ['Pricing', 'ERP Software Pricing & Plans | Raxwo', 'View ERP software prices by product and compare plan features and support options. Request a quote for custom requirements.'],
  portfolio: ['Portfolio', 'Software Projects & Client Solutions | Raxwo', 'Explore selected ERP, POS, and business software projects and see how they address workflows across retail, distribution, and services.'],
  about: ['About', 'About Raxwo | Software Company in Sri Lanka', 'Learn about Raxwo, a Sri Lankan software company that builds ERP, POS, and custom digital solutions for businesses.'],
  'our-team': ['Our Team', 'Meet Our Team | Raxwo', 'Meet the leadership and team behind Raxwo’s software and learn how they work with businesses to deliver projects.'],
  careers: ['Careers', 'IT Careers & Job Opportunities | Raxwo', 'Explore career opportunities at Raxwo and browse open roles by department, location, and employment type.'],
  contact: ['Contact', 'Contact Raxwo | Software Solutions Sri Lanka', 'Contact Raxwo’s Sri Lanka team about ERP and POS software, a product demo, or a custom software project.'],
  clients: ['All Clients', 'Our Clients & Business Partners | Raxwo', 'Browse the Raxwo client directory and explore the businesses and industries that use its software.'],
  'privacy-policy': ['Privacy Policy', 'Privacy Policy | Raxwo', 'See how Raxwo collects, uses, and protects personal information when you visit its website or purchase software.'],
  'terms-conditions': ['Terms & Conditions', 'Terms & Conditions | Raxwo', 'Read Raxwo’s terms for using the website and purchasing software, including payments, licensing, and refunds.'],
};

const parents = {
  'development-hub': 'services',
  'creative-design-studio': 'services',
  'marketing-lab': 'services',
  'product-detail': 'products',
  'career-detail': 'careers',
  'our-team': 'about',
  clients: 'portfolio',
};

const privateTitles = {
  admin: 'Administration',
  'admin-signin': 'Administrator Sign In',
  signin: 'Sign In',
  'my-orders': 'My Orders',
  customize: 'Customize Software',
  order: 'Order',
  'checkout-customer': 'Checkout',
  'checkout-payment': 'Payment',
  'order-success': 'Order Confirmation',
  'career-apply': 'Job Application',
};

const clean = value => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';

function snippet(...parts) {
  const text = parts.map(clean).filter(Boolean).join(' ');
  return text.length <= 158 ? text : `${text.slice(0, 158).replace(/\s+\S*$/, '')}…`;
}

export function isActivePublicJob(job, now = Date.now()) {
  if (!job || job.status !== 'open' || !clean(job.title) || !clean(job.description)) return false;
  if (!job.deadline) return true;
  const deadline = /^\d{4}-\d{2}-\d{2}$/.test(job.deadline)
    ? `${job.deadline}T23:59:59.999+05:30`
    : job.deadline;
  return Date.parse(deadline) >= now;
}

function breadcrumbs(route, path, name) {
  const parent = parents[route];
  const entries = [['Home', '/'], ...(parent ? [[publicPages[parent][0], routePath(parent)]] : []), [name, path]];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: entries.map(([label, href], index) => ({
      '@type': 'ListItem', position: index + 1, name: label, item: absolute(href),
    })),
  };
}

const organization = {
  '@type': 'Organization',
  '@id': `${siteOrigin}/#organization`,
  name: siteName,
  legalName: 'Raxwo (PVT) LTD',
  url: absolute('/'),
  logo: absolute('/raxwo-logo.png'),
  email: 'contact@raxwo.net',
  telephone: '+94743573333',
  sameAs: [
    'https://web.facebook.com/Raxwo',
    'https://www.instagram.com/raxwo/',
    'https://www.youtube.com/@RaxwoTechnology',
    'https://www.linkedin.com/company/raxwo/',
    'https://www.tiktok.com/@raxwotech',
  ],
};

export function pageSeo(route, { product, job, pending = false } = {}) {
  let page = publicPages[route];
  let path = routePath(route);
  let software;

  if (route === 'product-detail' && product && isPublicEntryId(product.id)) {
    const overview = product.detailPage?.overview;
    const name = clean(overview?.name) || clean(product.name);
    const subtitle = clean(overview?.subtitle ?? product.subtitle);
    const overviewDescription = clean(overview?.fullDescription ?? product.fullDescription) || clean(product.tagline);
    const summary = clean(overview?.fullDescription) || clean(product.tagline) || overviewDescription || subtitle;
    if (name && summary) {
      path = productPath(product.id);
      page = [name, `${[name, subtitle].filter(Boolean).join(' – ')} | Raxwo`, snippet(`${name}.`, summary)];
      if (product.detailPage?.visibility?.overview !== false) {
        software = {
          '@type': 'SoftwareApplication', '@id': `${absolute(path)}#software`, name,
          ...(overviewDescription && { description: overviewDescription }),
          url: absolute(path), applicationCategory: 'BusinessApplication',
        };
        const price = Number(product.priceLKR);
        if (Number.isFinite(price) && price > 0) {
          software.offers = { '@type': 'Offer', price, priceCurrency: 'LKR', url: absolute(path) };
        }
      }
    }
  }

  if (route === 'career-detail' && isActivePublicJob(job) && isPublicEntryId(job.id)) {
    const name = clean(job.title);
    path = jobPath(job.id);
    page = [name, `${name}${clean(job.location) ? ` in ${clean(job.location)}` : ''} | Raxwo Careers`, snippet(`${name} at Raxwo.`, job.description)];
  }

  if (!page) {
    const label = privateTitles[route] ?? (pending ? (route === 'career-detail' ? 'Careers' : 'Software Products')
      : route === 'product-detail' ? 'Product Unavailable' : route === 'career-detail' ? 'Job Unavailable' : 'Page Not Found');
    return { title: `${label} | Raxwo`, ...(pending ? {} : { noindex: true }) };
  }

  const [label, title, description] = page;
  const graph = route === 'home' ? [
    organization,
    {
      '@type': 'WebSite', '@id': `${siteOrigin}/#website`, url: absolute('/'), name: siteName,
      publisher: { '@id': organization['@id'] },
    },
  ] : [breadcrumbs(route, path, label)];
  if (software) graph.push(software);
  return { title, description, path, canonical: absolute(path), graph };
}

export const escapeMarkup = value => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

export function seoHead(page) {
  const mark = 'data-raxwo-seo';
  const meta = (kind, key, value) => `<meta ${mark} ${kind}="${key}" content="${escapeMarkup(value)}">`;
  const tags = [`<title ${mark}="${escapeMarkup(page.path || '')}">${escapeMarkup(page.title)}</title>`];
  if (page.noindex) tags.push(meta('name', 'robots', 'noindex'));
  if (page.canonical) {
    tags.push(
      meta('name', 'description', page.description),
      `<link ${mark} rel="canonical" href="${escapeMarkup(page.canonical)}">`,
      meta('property', 'og:site_name', siteName),
      meta('property', 'og:type', 'website'),
      meta('property', 'og:title', page.title),
      meta('property', 'og:description', page.description),
      meta('property', 'og:url', page.canonical),
      meta('property', 'og:image', shareImage),
      meta('property', 'og:image:alt', 'Raxwo'),
      meta('name', 'twitter:card', 'summary'),
      meta('name', 'twitter:title', page.title),
      meta('name', 'twitter:description', page.description),
      meta('name', 'twitter:image', shareImage),
      meta('name', 'twitter:image:alt', 'Raxwo'),
      `<script ${mark} type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': page.graph }).replaceAll('<', '\\u003c')}</script>`,
    );
  }
  return tags.join('\n    ');
}

export function sitemapXml(products, jobs) {
  const pages = [
    ...Object.keys(publicPages).map(route => pageSeo(route)),
    ...products.map(product => pageSeo('product-detail', { product })),
    ...jobs.map(job => pageSeo('career-detail', { job })),
  ];
  const urls = new Set(pages.map(page => page.canonical).filter(Boolean));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].map(url => `  <url><loc>${escapeMarkup(url)}</loc></url>`).join('\n')}\n</urlset>\n`;
}
