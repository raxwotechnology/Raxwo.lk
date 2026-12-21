const fields = require('../frontend/src/data/productDetailFields.json');
const { parsePhoto } = require('./clientDirectory');

function text(value = '', limit = 2000) {
  if (typeof value !== 'string' || value.trim().length > limit) throw new TypeError('Product detail text exceeds its field limit.');
  return value.trim();
}

function list(value, max, map) {
  if (!Array.isArray(value) || value.length > max) throw new TypeError(`Use up to ${max} entries in this list.`);
  return value.map(map);
}

function photo(value = '') {
  if (!value) return '';
  if (typeof value !== 'string') throw new TypeError('Choose a valid image.');
  if (value.startsWith('data:')) {
    parsePhoto(value);
    return value;
  }
  if (value.length <= 2048 && (/^\/(?!\/)[^\\\s]+$/.test(value) || /^https?:\/\/[^\s\\]+$/i.test(value))) {
    const url = new URL(value, 'https://example.com');
    if (!url.username && !url.password) return value;
  }
  throw new TypeError('Enter a valid image URL or upload a photo.');
}

function object(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Invalid product detail settings.');
  return value;
}

function validateProductDetailPage(value) {
  if (value === null) return null;
  object(value);
  const overview = {};
  for (const key of ['name', 'subtitle', 'category', 'badge', 'fullDescription']) {
    if (value.overview?.[key] !== undefined) overview[key] = text(value.overview[key]);
  }
  for (const [key, max] of [['rating', 5], ['reviewsCount', 1_000_000]]) {
    const number = value.overview?.[key];
    if (number === undefined) continue;
    if (typeof number !== 'number' || !Number.isFinite(number) || number < 0 || number > max ||
        (key === 'reviewsCount' && !Number.isInteger(number))) throw new TypeError('Enter a valid rating and deployment count.');
    overview[key] = number;
  }
  const visibility = {};
  const copy = {};
  for (const [section, labels] of Object.entries(fields)) {
    visibility[section] = value.visibility?.[section] !== false;
    for (const [key] of labels) {
      const content = text(value.copy?.[key]);
      if (content) copy[key] = content;
    }
  }

  const detail = { overview, visibility, copy, heroImage: photo(value.heroImage), heroImageAlt: text(value.heroImageAlt, 240) };
  if (value.advantages !== undefined) detail.advantages = list(value.advantages, 24, item => text(item)).filter(Boolean);
  if (value.modules !== undefined) detail.modules = list(value.modules, 24, item => {
    object(item);
    const title = text(item.title, 240);
    if (!title) throw new TypeError('Enter a title for each module.');
    const module = {
      title, moduleNumber: text(item.moduleNumber, 140), emoji: text(item.emoji, 24), description: text(item.description),
      bullets: list(item.bullets, 24, bullet => ({ label: text(object(bullet).label, 240), text: text(bullet.text) })).filter(bullet => bullet.label),
      images: Object.fromEntries(['pc', 'tablet', 'mobile'].map(mode => [mode, photo(item.images?.[mode])])),
      imageAlt: text(item.imageAlt, 240),
    };
    if (item.example !== undefined && item.example !== null) {
      const [task, rows, action, result] = list(item.example, 4, part => part);
      module.example = [text(task), list(rows, 24, row => list(row, 2, part => text(part, 240))).filter(row => row[0]), text(action), text(result)];
    }
    return module;
  });
  return detail;
}

module.exports = { validateProductDetailPage };
