import { mapCountries } from './worldMapGeometry';

// Use the countries already represented on the website's global presence map.
export const clientCountries = mapCountries.map(({ id, name, nameSi }) => ({ id, name, nameSi }));

export function clientCountryId(client) {
  const country = String(client.countryCode || client.country || '').trim().toLowerCase();
  return clientCountries.find(({ id, name, nameSi }) => (
    country === id || country === name.toLowerCase() || country === nameSi
  ))?.id ?? null;
}
