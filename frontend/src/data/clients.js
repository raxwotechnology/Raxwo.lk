export async function fetchClients(signal) {
  const response = await fetch('/api/client-directory', { signal });
  if (!response.ok) throw new Error('Could not load the client list.');
  const { clients } = await response.json();
  if (!Array.isArray(clients)) throw new Error('Invalid client list.');
  return clients;
}
