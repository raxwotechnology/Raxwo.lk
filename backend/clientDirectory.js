const { createHash, randomUUID } = require('node:crypto');
const { getClientDirectory, updateClientDirectory } = require('./store');

const defaults = Array.from({ length: 60 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return { id: `client-${number}`, name: `Client ${number}`, photo: null };
});

function getClients() {
  return getClientDirectory() ?? defaults;
}

function getPublicClients() {
  return getClients().filter(client => client.hidden !== true);
}

function publicClient({ id, name, photo }) {
  return { id, name, logo: photo ? (photo.url || `/api/client-directory/${encodeURIComponent(id)}/photo?v=${photo.version || '1'}`) : null };
}

async function uploadPhotoToCloudinary(photo, clientId) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET on the server.');
  }
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'raxwo/client-logos';
  const publicId = `${clientId}-${randomUUID()}`;
  const signed = { folder, public_id: publicId, timestamp };
  const signature = createHash('sha1')
    .update(`${Object.keys(signed).sort().map(key => `${key}=${signed[key]}`).join('&')}${apiSecret}`)
    .digest('hex');
  const body = new URLSearchParams({
    ...signed,
    api_key: apiKey,
    signature,
    file: photo,
  });
  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const result = await response.json();
  if (!response.ok || !result.secure_url) {
    throw new Error(result.error?.message || 'Cloudinary could not store this client logo.');
  }
  return { url: result.secure_url, publicId: result.public_id, version: String(result.version) };
}

function parsePhoto(photo) {
  if (photo === null) return null;
  const match = typeof photo === 'string' && photo.length <= 65_536 &&
    /^data:image\/(webp|png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(photo);
  if (!match) throw new TypeError('Choose a valid JPG, PNG, or WebP image.');
  const [, type, base64] = match;
  const data = Buffer.from(base64, 'base64');
  const valid = type === 'webp'
    ? data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP'
    : type === 'png' ? data.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
      : data.subarray(0, 3).toString('hex') === 'ffd8ff';
  if (!valid) throw new TypeError('The uploaded file does not match its image format.');
  return { type: `image/${type}`, base64, version: createHash('sha256').update(data).digest('hex').slice(0, 16) };
}

async function saveClient(id, body) {
  const entries = getClients();
  const existing = id && entries.find(client => client.id === id);
  if (id && !existing) return null;
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  if (!name || name.length > 120) throw new TypeError('Enter a client name of up to 120 characters.');
  let photo = body.photo === undefined ? existing?.photo ?? null : parsePhoto(body.photo);
  const clientId = id || randomUUID();
  if (photo && !photo.url) {
    const uploadPayload = typeof body?.photo === 'string'
      ? body.photo
      : `data:${photo.type};base64,${photo.base64}`;
    photo = await uploadPhotoToCloudinary(uploadPayload, clientId);
  }
  const client = { id: clientId, name, photo, hidden: existing?.hidden === true };
  updateClientDirectory(existing ? entries.map(entry => entry.id === id ? client : entry) : [...entries, client]);
  return publicClient(client);
}

function updateClientAction(id, action) {
  const entries = getClients();
  const index = entries.findIndex(client => client.id === id);
  if (index < 0) return null;
  if (action === 'hide' || action === 'show') {
    const updated = entries.map(client => client.id === id ? { ...client, hidden: action === 'hide' } : client);
    updateClientDirectory(updated);
    return publicClient(updated[index]);
  }
  if (action !== 'up' && action !== 'down') throw new TypeError('Choose a valid client action.');
  const nextIndex = index + (action === 'up' ? -1 : 1);
  if (nextIndex < 0 || nextIndex >= entries.length) return publicClient(entries[index]);
  const updated = [...entries];
  [updated[index], updated[nextIndex]] = [updated[nextIndex], updated[index]];
  updateClientDirectory(updated);
  return publicClient(updated[nextIndex]);
}

function removeClient(id) {
  const entries = getClients();
  const next = entries.filter(client => client.id !== id);
  if (next.length === entries.length) return false;
  updateClientDirectory(next);
  return true;
}

module.exports = { getClients, getPublicClients, publicClient, saveClient, updateClientAction, removeClient, parsePhoto };
