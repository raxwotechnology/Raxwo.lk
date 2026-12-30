const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');

const Product = require('./models/Product');
const Inquiry = require('./models/Inquiry');

const Sale = require('./models/Sale');

const { router: authRouter, provisionAdmin } = require('./routes/auth');
const adminRouter = require('./routes/admin');
const ordersRouter = require('./routes/orders');
const { verifyToken, requireRole } = require('./middleware/auth');
const { inMemoryInquiries, addInquiry, updateProductOverride, getFooterProductIds, getSeasonalPromotion } = require('./store');
const { getSetting, getPortfolioLinks } = require('./siteSettings');

const { buildEntry, prepareEntryImages, listEntries, listFallbackProducts, publishEntry } = require('./catalogPublishing');
const { uploadDataImages } = require('./cloudinaryStorage');

const { validateProductDetailPage } = require('./productDetailPage');
const { erpProducts, defaultProductImages } = require('./productDefaults');
const { getHomepageProductLogos, publicHomepageProductLogo } = require('./homepageProductLogos');
const { getLeaders, publicLeader } = require('./leadershipDirectory');
const { getPublicClients, publicClient, parsePhoto } = require('./clientDirectory');
const { mountSearchRoutes } = require('./searchRoutes');

const app = express();
const PORT = process.env.PORT || 5050;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/raxwo';

let isMongoConnected = false;
const publicProductFilter = { isPublished: { $ne: false } };

app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(cors());
app.use('/api/admin/portfolio-projects', express.json({ limit: '768kb' }));
app.use('/api/admin/software-products', express.json({ limit: '160kb' }));
app.put('/api/products/:id', verifyToken, express.json({ limit: '6mb' }));
app.use(express.json());

// Mount Modular Enterprise Routers
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/integrations/management-orders', require('./routes/managementOrders'));
app.use('/api/company', require('./routes/company'));

for (const [path, list, present] of [
  ['client-directory', getPublicClients, publicClient],
  ['leadership-directory', getLeaders, publicLeader],
  ['homepage-product-logos', getHomepageProductLogos, publicHomepageProductLogo],
]) {
  app.get(`/api/${path}`, async (req, res, next) => {
    try {
      res.set('Cache-Control', 'no-store').json({ clients: (await list()).map(present) });
    } catch (error) {
      next(error);
    }
  });
  app.get(`/api/${path}/:id/photo`, async (req, res, next) => {
    try {
      const photo = (await list()).find(entry => entry.id === req.params.id)?.photo;
      res.set('Cache-Control', 'no-cache');
      if (!photo) return res.sendStatus(404);
      if (photo.url) return res.redirect(302, photo.url);
      return res.type(photo.type).send(Buffer.from(photo.base64, 'base64'));
    } catch (error) {
      return next(error);
    }
  });
}

app.get('/api/seasonal-promotion', async (req, res, next) => {
  try {
    const settings = await getSetting('seasonalPromotion', getSeasonalPromotion);
    res.set('Cache-Control', 'no-store').json({ settings });
  } catch (error) { next(error); }
});

app.get('/api/footer-products', async (req, res, next) => {
  try {
    const productIds = await getSetting('footerProductIds', getFooterProductIds);
    res.set('Cache-Control', 'no-store').json({ productIds });
  } catch (error) { next(error); }
});

app.get('/api/portfolio-links', async (req, res, next) => {
  try {
    const links = await getPortfolioLinks();
    res.set('Cache-Control', 'no-store').json({ success: true, data: Object.fromEntries(Object.entries(links).map(([id, value]) => [id, typeof value === 'string' ? value : value.detailsUrl])) });
  } catch (error) { next(error); }
});

for (const [path, kind] of [['portfolio-projects', 'portfolio'], ['pricing-plans', 'plan']]) {
  app.get(`/api/${path}`, async (req, res, next) => {
    try {
      res.set('Cache-Control', 'no-store').json({ success: true, data: await listEntries(kind) });
    } catch (error) {
      next(error);
    }
  });
}

// In-memory / mock database store
let liveStats = {
  salesToday: 148500,
  salesGrowth: "+12.5%",
  newOrders: 24,
  ordersGrowth: "+8.2%",
  lowStockCount: 8,
  lowStockStatus: "Reorder",
  mobileTodaySales: 48200,
  mobileCompletedOrders: 12,
  systemStatus: {
    status: "online",
    label: "System ready",
    subtext: "All services online",
    uptime: "99.98%",
    lastSync: new Date().toISOString()
  },
  revenueChart: [
    { day: "Mon", revenue: 95000, height: 45 },
    { day: "Tue", revenue: 110000, height: 55 },
    { day: "Wed", revenue: 84000, height: 40 },
    { day: "Thu", revenue: 135000, height: 75 },
    { day: "Fri", revenue: 160000, height: 90 },
    { day: "Sat", revenue: 148500, height: 82 },
    { day: "Sun", revenue: 120000, height: 60 }
  ]
};


const currencyRates = {
  LKR: { symbol: "LKR", rate: 1, name: "Sri Lankan Rupee" },
  USD: { symbol: "$", rate: 0.0033, name: "US Dollar" },
  EUR: { symbol: "€", rate: 0.0030, name: "Euro" },
  GBP: { symbol: "£", rate: 0.0026, name: "British Pound" },
  INR: { symbol: "₹", rate: 0.28, name: "Indian Rupee" }
};


let userInquiries = [];

// MongoDB Connection & Seeding
async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 6000
    });
    isMongoConnected = true;
    console.log(`[MongoDB] Connected successfully (${MONGODB_URI.split('@').pop()})`);
    await seedProductsIfEmpty();
    await provisionAdmin();
  } catch (err) {
    isMongoConnected = false;
    console.warn(`[MongoDB] Notice: Could not connect to MongoDB (${err.message}). Using in-memory fallback store.`);
  }
}

async function seedProductsIfEmpty() {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(erpProducts);
      console.log(`[MongoDB] Seeded ${erpProducts.length} ERP products into database.`);
    } else {
      for (const [id, img] of Object.entries(defaultProductImages)) {
        await Product.updateMany({ id, $or: [{ image: null }, { image: { $exists: false } }] }, { $set: { image: img } });
      }
    }
  } catch (err) {
    console.error('[MongoDB] Error seeding products:', err.message);
  }
}

connectDB();

// API Endpoints
app.get('/api/health', (req, res) => {
  res.json({
    status: "online",
    message: "Raxwo ERP Platform API is operational",
    database: isMongoConnected ? "connected" : "in-memory-fallback",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/stats', (req, res) => {
  res.json({
    success: true,
    data: liveStats
  });
});

app.post('/api/sales/new', async (req, res) => {
  const { amount = 12500, customer = "Walk-in Customer", itemsCount = 1 } = req.body || {};
  const added = Number(amount) || 12500;
  liveStats.salesToday += added;
  liveStats.newOrders += 1;
  liveStats.mobileTodaySales += Math.round(added * 0.4);
  liveStats.mobileCompletedOrders += 1;

  // Update current day in chart
  const currentDay = liveStats.revenueChart[5]; // Saturday/Today
  currentDay.revenue += added;

  // Persist to MongoDB if connected
  if (isMongoConnected) {
    try {
      await Sale.create({ amount: added, customer, itemsCount });
    } catch (e) {
      console.warn('[MongoDB] Failed to persist sale:', e.message);
    }
  }

  res.json({
    success: true,
    message: `Sale of LKR ${added.toLocaleString()} recorded successfully!`,
    stats: liveStats
  });
});

app.get('/api/products', async (req, res) => {
  const { category, search } = req.query;

  if (isMongoConnected) {
    try {
      const query = { ...publicProductFilter };
      if (category && category !== 'All') {
        query.category = { $regex: new RegExp(`^${category}$`, 'i') };
      }
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { tagline: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } }
        ];
      }
      const dbProducts = await Product.find(query).lean();
      return res.json({
        success: true,
        count: dbProducts.length,
        source: 'mongodb',
        data: dbProducts
      });
    } catch (err) {
      console.warn('[MongoDB] Query failed, falling back to memory:', err.message);
    }
  }

  let filtered = listFallbackProducts();

  if (category && category !== 'All') {
    filtered = filtered.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
  }

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      (p.tagline ?? '').toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  res.json({
    success: true,
    count: filtered.length,
    source: 'in-memory',
    data: filtered
  });
});

app.put('/api/products/:id', verifyToken, requireRole(['super_admin', 'sales_admin']), async (req, res, next) => {
  const { id } = req.params;
  const { priceLKR, image, detailPage } = req.body ?? {};
  const updates = {};
  if (priceLKR !== undefined) {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ success: false, message: 'Only Super Administrators can change product prices.' });
    }
    if (typeof priceLKR !== 'number' || !Number.isFinite(priceLKR) || priceLKR <= 0) {
      return res.status(400).json({ success: false, message: 'Enter a valid LKR price.' });
    }
    updates.priceLKR = priceLKR;
  }
  if (image !== undefined) {
    if (typeof image !== 'string' || !image.trim()) {
      return res.status(400).json({ success: false, message: 'Enter a valid product image.' });
    }
    const source = image.trim();
    try {
      if (/^data:/i.test(source)) parsePhoto(source);
      else if (source.length > 2048) throw new TypeError('Enter a valid product image.');
      updates.image = /^data:/i.test(source) ? await uploadDataImages(source, 'raxwo/products') : source;
    } catch (error) {
      return res.status(error instanceof TypeError ? 400 : 502).json({ success: false, message: error.message });
    }
  }
  if (detailPage !== undefined) {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ success: false, message: 'Only Super Administrators can change product details.' });
    }
    try {
      updates.detailPage = await uploadDataImages(validateProductDetailPage(detailPage), 'raxwo/product-details');
    } catch (error) {
      return res.status(error instanceof TypeError ? 400 : 502).json({ success: false, message: error.message });
    }
  }
  if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: 'Enter a price, image, or product detail.' });

  try {
    let product;
    if (mongoose.connection.readyState === 1) {
      product = await Product.findOneAndUpdate(
        { isPublished: { $ne: false }, $or: [{ id }, { _id: /^[0-9a-f]{24}$/i.test(id) ? id : null }] },
        { $set: updates }, { new: true }
      ).lean();
    } else {
      const original = listFallbackProducts().find(item => item.id === id);
      if (original) product = { ...original, ...updates };
    }
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    updateProductOverride(product.id, updates);
    return res.json({ success: true, data: product });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/products', verifyToken, requireRole(['super_admin']), async (req, res, next) => {
  let product;
  try {
    product = await prepareEntryImages('product', buildEntry('product', req.body));
  } catch (error) {
    return res.status(error instanceof TypeError ? 400 : 502).json({ success: false, message: error.message });
  }
  try {
    if (!await publishEntry('product', product)) {
      return res.status(503).json({ success: false, message: 'The catalog database is temporarily unavailable.' });
    }
    return res.status(201).json({ success: true, data: product });
  } catch (error) {
    return next(error);
  }
});

let cachedRates = { ...currencyRates };
let lastRateFetch = 0;

app.get('/api/currencies', async (req, res) => {
  const now = Date.now();
  if (now - lastRateFetch > 3600000) {
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/LKR');
      if (response.ok) {
        const data = await response.json();
        if (data && data.rates) {
          if (data.rates.USD) cachedRates.USD.rate = Number(data.rates.USD.toFixed(6));
          if (data.rates.EUR) cachedRates.EUR.rate = Number(data.rates.EUR.toFixed(6));
          if (data.rates.GBP) cachedRates.GBP.rate = Number(data.rates.GBP.toFixed(6));
          if (data.rates.INR) cachedRates.INR.rate = Number(data.rates.INR.toFixed(4));
          lastRateFetch = now;
        }
      }
    } catch (e) {
      // Gracefully fall back to preset rates
    }
  }
  res.json({
    success: true,
    rates: cachedRates,
    lastUpdated: new Date(lastRateFetch || Date.now()).toISOString()
  });
});

app.post('/api/inquiries', async (req, res) => {
  const { name, phone, email, businessType, requirements, preferredErp } = req.body;
  if (!name || (!phone && !email)) {
    return res.status(400).json({ success: false, message: "Name and either a phone number or email address are required." });
  }

  const inquiry = {
    id: `INQ-${Date.now()}`,
    name,
    phone: phone || "N/A",
    email: email || "N/A",
    businessType: businessType || "Retail",
    requirements: requirements || "Custom ERP configuration",
    preferredErp: preferredErp || "General ERP",
    submittedAt: new Date().toISOString()
  };

  userInquiries.push(inquiry);
  addInquiry(inquiry);

  if (isMongoConnected) {
    try {
      await Inquiry.create(inquiry);
    } catch (e) {
      console.warn('[MongoDB] Failed to persist inquiry:', e.message);
    }
  }

  res.status(201).json({
    success: true,
    message: "Thank you! Our technical specialist will contact you within 15 minutes.",
    inquiryId: inquiry.id
  });
});

app.get('/api/inquiries', verifyToken, requireRole(['super_admin', 'sales_admin']), async (req, res) => {
  if (isMongoConnected) {
    try {
      const dbInquiries = await Inquiry.find().sort({ submittedAt: -1 }).lean();
      return res.json({
        success: true,
        count: dbInquiries.length,
        source: 'mongodb',
        data: dbInquiries
      });
    } catch (e) {
      console.warn('[MongoDB] Failed to fetch inquiries:', e.message);
    }
  }

  res.json({
    success: true,
    count: userInquiries.length,
    source: 'in-memory',
    data: userInquiries
  });
});

// ==========================================
// Serve Static Frontend Assets in Production
// ==========================================
const fs = require('fs');
const candidateDistPaths = [
  path.resolve(__dirname, '../frontend/dist'),
  path.resolve(__dirname, './dist'),
  path.resolve(__dirname, '../dist'),
  path.resolve(__dirname, './public')
];

const distPath = candidateDistPaths.find(p => fs.existsSync(path.join(p, 'index.html')));

if (distPath) {
  console.log(`[Raxwo] Serving static frontend files from: ${distPath}`);
  const servePage = mountSearchRoutes(app, distPath, async (id) => {
    if (!isMongoConnected) return listFallbackProducts().filter(product => id === undefined || product.id === id);
    const filter = id === undefined ? publicProductFilter : { ...publicProductFilter, id };
    return Product.find(filter, 'id name subtitle tagline fullDescription priceLKR detailPage.overview detailPage.visibility.overview')
      .maxTimeMS(1500).lean();
  });
  app.use(express.static(distPath));

  // SPA fallback for client-side routing (React / Vite)
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    // Do not serve index.html for missing static assets or files with extensions
    if (req.path.startsWith('/assets/') || path.extname(req.path)) {
      return res.status(404).type('text/plain').send('404 Not Found');
    }
    return servePage(req, res, next);
  });
} else {
  console.warn('[Raxwo] Notice: No static frontend dist folder found. Serving API status fallback.');
  app.get('/', (req, res) => {
    res.status(200).send(`
      <!DOCTYPE html>
      <html>
        <head><title>Raxwo.lk Backend</title></head>
        <body style="font-family:sans-serif;text-align:center;padding:50px;background:#0c0827;color:#fff;">
          <h2>Raxwo ERP Platform API is Online</h2>
          <p>Static build is being generated. Please run build:frontend.</p>
        </body>
      </html>
    `);
  });
}

// Global Express Error Handler (prevents hung requests and 504 timeouts)
app.use((err, req, res, next) => {
  console.error('[Raxwo Server Error]:', err.message || err);
  if (!res.headersSent) {
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

// Process-level unhandled exception/rejection safety nets
process.on('uncaughtException', (err) => {
  console.error('[Uncaught Exception]:', err.message || err);
});

process.on('unhandledRejection', (reason) => {
  console.error('[Unhandled Rejection]:', reason);
});

const HOST = process.env.HOST || '0.0.0.0';

const server = app.listen(PORT, HOST, () => {
  console.log(`[Raxwo Backend] Server running on http://${HOST}:${PORT}`);
});
