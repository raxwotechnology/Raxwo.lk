const { randomUUID } = require('node:crypto');
const { parsePhoto } = require('./clientDirectory');
const { getLeadershipDirectory, updateLeadershipDirectory } = require('./store');

const defaults = [
  {
    id: 'rashin-sheheran', name: 'Rashin Sheheran', role: 'Founder & CEO', roleSi: 'නිර්මාතෘ සහ ප්‍රධාන විධායක නිලධාරී',
    summary: 'Leading Raxwo Pvt Ltd toward global growth with innovative software and business solutions',
    summarySi: 'නවෝත්පාදන මෘදුකාංග සහ ව්‍යාපාරික විසඳුම් සමඟ Raxwo Pvt Ltd ගෝලීය වර්ධනය කරා මෙහෙයවයි.',
  },
  {
    id: 'krd-fernando', name: 'K R D Fernando', role: 'Project Manager', roleSi: 'ව්‍යාපෘති කළමනාකරු',
    summary: 'Expert in leading software development teams, ensuring high-quality and timely delivery of digital solutions.',
    summarySi: 'මෘදුකාංග සංවර්ධන කණ්ඩායම් මෙහෙයවීමේ විශේෂඥයෙකු ලෙස උසස් තත්ත්වයේ ඩිජිටල් විසඳුම් නියමිත වේලාවට ලබා දීම සහතික කරයි.',
  },
  {
    id: 'simplebook', name: 'SimpleBook (Pvt) Ltd', role: 'Company Secretary', roleSi: 'සමාගම් ලේකම්',
    summary: 'Handles corporate compliance, ensuring Raxwo operates as a fully registered software company in Sri Lanka.',
    summarySi: 'සමාගම් අනුකූලතාව කළමනාකරණය කරමින් Raxwo ශ්‍රී ලංකාවේ පූර්ණ ලියාපදිංචි මෘදුකාංග සමාගමක් ලෙස ක්‍රියාත්මක වන බව සහතික කරයි.',
  },
];

function getLeaders() {
  return getLeadershipDirectory() ?? defaults;
}

function publicLeader({ photo, ...leader }) {
  return { ...leader, logo: photo ? `/api/leadership-directory/${leader.id}/photo?v=${photo.version}` : null };
}

function saveLeader(id, body) {
  const entries = getLeaders();
  const existing = id && entries.find(entry => entry.id === id);
  if (id && !existing) return null;
  const fields = {};
  for (const [key, max] of Object.entries({ name: 120, role: 120, summary: 600, roleSi: 120, summarySi: 600 })) {
    const value = typeof body?.[key] === 'string' ? body[key].trim() : existing?.[key] || '';
    if (value.length > max || (['name', 'role'].includes(key) && !value)) throw new TypeError(`Enter a valid ${key === 'name' ? 'name' : key === 'role' ? 'role' : 'description'}.`);
    fields[key] = value;
  }
  const photo = body.photo === undefined ? existing?.photo ?? null : parsePhoto(body.photo);
  const leader = { id: id || randomUUID(), ...fields, photo };
  updateLeadershipDirectory(existing ? entries.map(entry => entry.id === id ? leader : entry) : [...entries, leader]);
  return publicLeader(leader);
}

function removeLeader(id) {
  const entries = getLeaders();
  const updated = entries.filter(entry => entry.id !== id);
  if (entries.length === updated.length) return false;
  updateLeadershipDirectory(updated);
  return true;
}

module.exports = { getLeaders, publicLeader, saveLeader, removeLeader };
