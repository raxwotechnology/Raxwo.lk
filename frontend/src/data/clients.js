// Normalize the API's legacy `logo` field at the boundary. UI consumers use logoUrl.
export function normalizeClient({ logo, logoUrl, ...client }) {
  return { ...client, logoUrl: logoUrl ?? logo ?? null };
}

export async function fetchClients(signal, directory = 'client-directory') {
  const response = await fetch(`/api/${directory}`, { signal });
  if (!response.ok) throw new Error('Could not load the client list.');
  const { clients } = await response.json();
  if (!Array.isArray(clients)) throw new Error('Invalid client list.');
  return clients.map(normalizeClient);
}
