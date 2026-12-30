const mongoose = require('mongoose');
const { getPortfolioLinks: getStoredPortfolioLinks, updatePortfolioLink: updateStoredPortfolioLink, clearPortfolioLink: clearStoredPortfolioLink } = require('./store');

const SiteSetting = mongoose.models.SiteSetting || mongoose.model('SiteSetting', new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: { type: mongoose.Schema.Types.Mixed, default: null },
}, { timestamps: true }));

function mongoReady() {
  return mongoose.connection.readyState === 1;
}

async function getSetting(key, fallback) {
  if (!mongoReady()) return fallback();
  const current = await SiteSetting.findOne({ key }).lean();
  if (current) return current.value;
  const value = fallback();
  try {
    await SiteSetting.updateOne({ key }, { $setOnInsert: { value } }, { upsert: true });
  } catch (error) {
    if (error.code !== 11000) throw error;
  }
  const saved = await SiteSetting.findOne({ key }).lean();
  return saved?.value ?? value;
}

async function setSetting(key, value, fallbackWrite) {
  if (!mongoReady()) {
    fallbackWrite(value);
    return value;
  }
  await SiteSetting.updateOne({ key }, { $set: { value } }, { upsert: true });
  return value;
}

async function getPortfolioLinks() {
  return getSetting('portfolioLinks', getStoredPortfolioLinks);
}

async function updatePortfolioLink(projectId, links) {
  if (!mongoReady()) return updateStoredPortfolioLink(projectId, links);
  const current = await getPortfolioLinks();
  await setSetting('portfolioLinks', { ...current, [projectId]: links }, value => {
    for (const [id, entry] of Object.entries(value)) updateStoredPortfolioLink(id, entry);
  });
}

async function clearPortfolioLink(projectId) {
  if (!mongoReady()) return clearStoredPortfolioLink(projectId);
  const current = await getPortfolioLinks();
  if (!Object.hasOwn(current, projectId)) return;
  const next = { ...current };
  delete next[projectId];
  await setSetting('portfolioLinks', next, value => {
    for (const id of Object.keys(current)) clearStoredPortfolioLink(id);
    for (const [id, entry] of Object.entries(value)) updateStoredPortfolioLink(id, entry);
  });
}

module.exports = { getSetting, setSetting, getPortfolioLinks, updatePortfolioLink, clearPortfolioLink };
