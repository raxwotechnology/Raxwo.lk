const { createHash, randomUUID } = require('node:crypto');

function getCloudinaryCredentials() {
  let cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  let apiKey = process.env.CLOUDINARY_API_KEY;
  let apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (process.env.CLOUDINARY_URL) {
    let parsed;
    try {
      parsed = new URL(process.env.CLOUDINARY_URL);
    } catch {
      throw new Error('CLOUDINARY_URL is not a valid Cloudinary connection URL.');
    }
    if (parsed.protocol === 'cloudinary:') {
      cloudName = parsed.hostname;
      apiKey = decodeURIComponent(parsed.username);
      apiSecret = decodeURIComponent(parsed.password);
    }
  }
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Cloudinary is not configured. Set CLOUDINARY_URL or all three CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET values on the server.');
  }
  return { cloudName, apiKey, apiSecret };
}

async function uploadImageToCloudinary(dataUri, folder = 'raxwo/uploads', assetId = randomUUID()) {
  const { cloudName, apiKey, apiSecret } = getCloudinaryCredentials();
  const timestamp = Math.floor(Date.now() / 1000);
  const publicId = `${assetId}-${randomUUID()}`;
  const signed = { folder, public_id: publicId, timestamp };
  const signature = createHash('sha1')
    .update(`${Object.keys(signed).sort().map(key => `${key}=${signed[key]}`).join('&')}${apiSecret}`)
    .digest('hex');
  const body = new URLSearchParams({ ...signed, api_key: apiKey, signature, file: dataUri });
  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const result = await response.json();
  if (!response.ok || !result.secure_url) {
    throw new Error(result.error?.message || 'Cloudinary could not store this image.');
  }
  return { url: result.secure_url, publicId: result.public_id, version: String(result.version) };
}

async function uploadDataImages(value, folder) {
  if (typeof value === 'string' && /^data:image\/(?:webp|png|jpeg);base64,/i.test(value)) {
    return (await uploadImageToCloudinary(value, folder)).url;
  }
  if (Array.isArray(value)) return Promise.all(value.map(item => uploadDataImages(item, folder)));
  if (value && typeof value === 'object') {
    return Object.fromEntries(await Promise.all(Object.entries(value).map(async ([key, item]) => [key, await uploadDataImages(item, folder)])));
  }
  return value;
}

module.exports = { uploadImageToCloudinary, uploadDataImages };
