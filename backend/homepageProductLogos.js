const { randomUUID } = require('node:crypto');
const mongoose = require('mongoose');
const defaults = require('../frontend/src/data/productLogos.json');
const { parsePhoto } = require('./clientDirectory');
const { uploadImageToCloudinary } = require('./cloudinaryStorage');
const { readPublishedEntries, addPublishedEntry, changePublishedEntry } = require('./store');

const kind = 'homepage-product-logo';
const HomepageProductLogo = mongoose.model('HomepageProductLogo', new mongoose.Schema({
  _id: String,
  name: String,
  photo: mongoose.Schema.Types.Mixed,
  hidden: Boolean,
}, { timestamps: true }));

async function getHomepageProductLogos() {
  let stored;
  if (mongoose.connection.readyState === 1) {
    const legacyEntries = readPublishedEntries(kind);
    for (const item of legacyEntries) {
      await HomepageProductLogo.updateOne({ _id: item.id }, {
        $setOnInsert: { name: item.name, photo: item.photo ?? null, hidden: item.hidden === true },
      }, { upsert: true });
    }
    stored = await HomepageProductLogo.find().sort({ createdAt: 1, _id: 1 }).lean();
  } else stored = readPublishedEntries(kind);
  const entries = new Map(defaults.map(item => [item.id, item]));
  for (const { _id, ...item } of stored) {
    const id = _id ?? item.id;
    const original = entries.get(id);
    entries.set(id, { ...original, ...item, id });
  }
  return [...entries.values()].filter(item => !item.hidden);
}

function publicHomepageProductLogo({ id, name, logo, photo }) {
  return { id, name, logo: photo ? (photo.url || `/api/homepage-product-logos/${id}/photo?v=${photo.version}`) : logo };
}

async function saveHomepageProductLogo(id, body) {
  const existing = id && (await getHomepageProductLogos()).find(item => item.id === id);
  if (id && !existing) return null;
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  if (!name || name.length > 120) throw new TypeError('Enter a product name of up to 120 characters.');
  let photo = body.photo === undefined ? existing?.photo ?? null : parsePhoto(body.photo);
  if (!photo && !existing?.logo) throw new TypeError('Upload a product logo.');
  const entry = { id: id || randomUUID(), name, photo };
  if (photo && !photo.url) {
    const payload = typeof body?.photo === 'string' ? body.photo : `data:${photo.type};base64,${photo.base64}`;
    entry.photo = await uploadImageToCloudinary(payload, 'raxwo/homepage-product-logos', entry.id);
  }
  if (mongoose.connection.readyState === 1) {
    if (id) {
      const result = await HomepageProductLogo.updateOne({ _id: id, hidden: { $ne: true } },
        { $set: { name, photo: entry.photo } }, { upsert: Boolean(existing.logo) });
      if (!result.matchedCount && !result.upsertedCount) return null;
    } else {
      await HomepageProductLogo.create({ _id: entry.id, name, photo: entry.photo });
    }
  } else {
    const status = id ? changePublishedEntry(kind, id, entry, true)
      : addPublishedEntry(kind, entry) ? 'saved' : 'unavailable';
    if (status !== 'saved') throw new Error('Product logo storage is unavailable.');
  }
  return publicHomepageProductLogo({ ...existing, ...entry });
}

async function removeHomepageProductLogo(id) {
  const existing = (await getHomepageProductLogos()).find(item => item.id === id);
  if (!existing) return false;
  if (mongoose.connection.readyState === 1) {
    if (existing.logo) {
      await HomepageProductLogo.updateOne({ _id: id }, { $set: { hidden: true }, $unset: { photo: 1 } }, { upsert: true });
    } else {
      await HomepageProductLogo.deleteOne({ _id: id });
    }
    return true;
  }
  const status = existing.logo ? changePublishedEntry(kind, id, { id, hidden: true }, true) : changePublishedEntry(kind, id);
  if (status === 'unavailable') throw new Error('Product logo storage is unavailable.');
  return status === 'saved';
}

module.exports = { getHomepageProductLogos, publicHomepageProductLogo, saveHomepageProductLogo, removeHomepageProductLogo };
