const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const localStorePath = process.env.NODE_ENV === 'development' && process.env.HOST === '127.0.0.1'
  ? process.env.RAXWO_LOCAL_STORE_PATH
  : '';
const STORE_PATH = localStorePath || path.join(__dirname, 'data', 'store.json');

// Default initial seed data
const DEFAULT_USERS = [
  {
    id: 'usr_buyer',
    _id: 'usr_buyer',
    name: 'Sample Buyer',
    email: 'buyer@raxwo.lk',
    password: bcrypt.hashSync('Buyer@12345', 10),
    role: 'buyer',
    company: 'Lanka Retail Mart',
    phone: '+94 77 345 6789'
  }
];

const DEFAULT_ORDERS = [
  {
    orderId: "ORD-2026-10482",
    id: "ord_demo_01",
    customer: {
      name: "Saman Kumara",
      email: "saman@gmail.com",
      phone: "077 987 6543",
      company: "Saman Textiles (Pvt) Ltd"
    },
    items: [
      {
        productId: "mobixa",
        name: "Mobixa Mobile Shop ERP",
        priceLKR: 85000,
        priceUSD: 280,
        quantity: 1
      }
    ],
    totalLKR: 85000,
    totalUSD: 280,
    currency: "LKR",
    paymentMethod: "bank_transfer",
    paymentStatus: "completed",
    status: "Active",
    licenseKey: "RAXWO-MBX-8821-KL40",
    invoiceNumber: "INV-2026-10482",
    createdAt: new Date(Date.now() - 7200000).toISOString()
  }
];

const DEFAULT_INQUIRIES = [
  {
    id: "INQ-1794800001",
    name: "Kasun Jayawardena",
    phone: "071 234 5678",
    email: "kasun@gmail.com",
    businessType: "Mobile & Accessories Retail",
    requirements: "Need 3 counter POS terminals with IMEI tracking",
    preferredErp: "Mobixa",
    status: "new",
    source: "website",
    submittedAt: new Date(Date.now() - 3600000).toISOString()
  }
];

let storeData = {
  users: [...DEFAULT_USERS],
  orders: [...DEFAULT_ORDERS],
  inquiries: [...DEFAULT_INQUIRIES],
  productOverrides: {},
  publishedEntries: {},
  footerProductIds: null,
  seasonalPromotion: null,
  clientDirectory: null,
  leadershipDirectory: null,
  portfolioLinks: {}
};

// Load existing data from disk if available
function loadStore() {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        storeData.users = Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : [...DEFAULT_USERS];
        storeData.orders = Array.isArray(parsed.orders) ? parsed.orders : [...DEFAULT_ORDERS];
        storeData.inquiries = Array.isArray(parsed.inquiries) ? parsed.inquiries : [...DEFAULT_INQUIRIES];
        storeData.productOverrides = (parsed.productOverrides && typeof parsed.productOverrides === 'object') ? parsed.productOverrides : {};
        storeData.publishedEntries = parsed.publishedEntries ?? {};
        storeData.leadershipDirectory = Array.isArray(parsed.leadershipDirectory) ? parsed.leadershipDirectory : null;
        storeData.clientDirectory = Array.isArray(parsed.clientDirectory) ? parsed.clientDirectory : null;
        storeData.seasonalPromotion = parsed.seasonalPromotion ?? null;
        storeData.footerProductIds = Array.isArray(parsed.footerProductIds) ? parsed.footerProductIds : null;
        storeData.portfolioLinks = parsed.portfolioLinks ?? {};
      }
    } else {
      saveStore();
    }
  } catch (err) {
    console.warn('[Store] Notice loading store from disk:', err.message);
    saveStore();
  }
}

function writeStore(data) {
  fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
  const pendingPath = `${STORE_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(pendingPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(pendingPath, STORE_PATH);
}

function saveStore() {
  try {
    writeStore(storeData);
  } catch (err) {
    console.error('[Store] Error saving store to disk:', err.message);
  }
}

// Initialize on module load
loadStore();

module.exports = {
  readPublishedEntries(kind) {
    return storeData.publishedEntries[kind] || [];
  },
  addPublishedEntry(kind, entry) {
    if (!localStorePath) return false;
    const publishedEntries = {
      ...storeData.publishedEntries,
      [kind]: [...(storeData.publishedEntries[kind] || []), entry],
    };
    writeStore({ ...storeData, publishedEntries });
    storeData.publishedEntries = publishedEntries;
    return true;
  },
  changePublishedEntry(kind, id, replacement, upsert = false) {
    if (!localStorePath) return 'unavailable';
    const entries = storeData.publishedEntries[kind] || [];
    const exists = entries.some(entry => entry.id === id);
    if (!exists && !upsert) return 'missing';

    let nextEntries = entries.filter(entry => entry.id !== id);
    if (replacement) {
      nextEntries = exists
        ? entries.map(entry => entry.id === id ? replacement : entry)
        : [...entries, replacement];
    }
    const publishedEntries = { ...storeData.publishedEntries, [kind]: nextEntries };
    const productOverrides = { ...storeData.productOverrides };
    const portfolioLinks = { ...storeData.portfolioLinks };
    if (kind === 'product') delete productOverrides[id];
    if (kind === 'portfolio') delete portfolioLinks[id];
    const updated = { ...storeData, publishedEntries, productOverrides, portfolioLinks };
    writeStore(updated);
    storeData = updated;
    return 'saved';
  },
  get inMemoryUsers() {
    return storeData.users;
  },
  get inMemoryOrders() {
    return storeData.orders;
  },
  get inMemoryInquiries() {
    return storeData.inquiries;
  },
  addUser(user) {
    storeData.users.push(user);
    saveStore();
    return user;
  },
  findUserByEmail(email) {
    const normalized = (email || '').toLowerCase().trim();
    return storeData.users.find(u => (u.email || '').toLowerCase().trim() === normalized);
  },
  updateLocalAdminCredentials(user, updates) {
    const index = storeData.users.indexOf(user);
    if (index === -1) return 'conflict';
    if (storeData.users.some(item => item !== user && item.email?.toLowerCase().trim() === updates.email)) return 'duplicate';
    const users = [...storeData.users];
    users[index] = { ...user, ...updates };
    writeStore({ ...storeData, users });
    storeData.users = users;
    return 'saved';
  },
  addOrder(order) {
    const orders = [order, ...storeData.orders];
    writeStore({ ...storeData, orders });
    storeData.orders = orders;
    return order;
  },
  updateOrder(orderId, updateFields) {
    const idx = storeData.orders.findIndex(o => o.orderId === orderId || o.id === orderId);
    if (idx !== -1) {
      storeData.orders[idx] = { ...storeData.orders[idx], ...updateFields };
      saveStore();
      return storeData.orders[idx];
    }
    return null;
  },
  addInquiry(inquiry) {
    storeData.inquiries.unshift(inquiry);
    saveStore();
    return inquiry;
  },
  updateInquiry(id, updateFields) {
    const idx = storeData.inquiries.findIndex(i => i.id === id || i._id === id);
    if (idx !== -1) {
      storeData.inquiries[idx] = { ...storeData.inquiries[idx], ...updateFields };
      saveStore();
      return storeData.inquiries[idx];
    }
    return null;
  },
  getProductOverrides() {
    return storeData.productOverrides || {};
  },
  getLeadershipDirectory() {
    return storeData.leadershipDirectory;
  },
  updateLeadershipDirectory(leadershipDirectory) {
    writeStore({ ...storeData, leadershipDirectory });
    storeData.leadershipDirectory = leadershipDirectory;
  },
  getClientDirectory() {
    return storeData.clientDirectory;
  },
  updateClientDirectory(clientDirectory) {
    writeStore({ ...storeData, clientDirectory });
    storeData.clientDirectory = clientDirectory;
  },
  getSeasonalPromotion() {
    return storeData.seasonalPromotion;
  },
  updateSeasonalPromotion(seasonalPromotion) {
    writeStore({ ...storeData, seasonalPromotion });
    storeData.seasonalPromotion = seasonalPromotion;
  },
  getFooterProductIds() {
    return storeData.footerProductIds;
  },
  updateFooterProductIds(footerProductIds) {
    writeStore({ ...storeData, footerProductIds });
    storeData.footerProductIds = footerProductIds;
  },
  getPortfolioLinks() {
    return storeData.portfolioLinks;
  },
  clearPortfolioLink(projectId) {
    if (!Object.hasOwn(storeData.portfolioLinks, projectId)) return;
    const portfolioLinks = { ...storeData.portfolioLinks };
    delete portfolioLinks[projectId];
    writeStore({ ...storeData, portfolioLinks });
    storeData.portfolioLinks = portfolioLinks;
  },
  updatePortfolioLink(projectId, links) {
    const portfolioLinks = { ...storeData.portfolioLinks, [projectId]: links };
    writeStore({ ...storeData, portfolioLinks });
    storeData.portfolioLinks = portfolioLinks;
  },
  updateProductOverride(productId, updates) {
    if (!storeData.productOverrides) storeData.productOverrides = {};
    storeData.productOverrides[productId] = {
      ...(storeData.productOverrides[productId] || {}),
      ...updates
    };
    saveStore();
    return storeData.productOverrides[productId];
  },
  saveStore
};
