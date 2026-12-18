import { useEffect, useRef, useState } from 'react';
import { Building2 } from 'lucide-react';
import { fetchClients, normalizeClient } from '../data/clients';

const fieldClass = 'mt-1 block w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink';

async function preparePhoto(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
    throw new Error('Choose a JPG, PNG, or WebP image up to 10 MB.');
  }
  const image = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 192 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    const photo = canvas.toDataURL('image/webp', 0.82);
    if (photo.length > 65_536) throw new Error('This photo is too large. Choose a smaller image.');
    return photo;
  } finally {
    image.close();
  }
}

export default function AdminClientDirectory({ getAuthHeaders }) {
  const [clients, setClients] = useState(null);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState(0);
  const editor = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchClients(controller.signal).then(entries => {
      if (!controller.signal.aborted) setClients(entries);
    }).catch(error => {
      if (!controller.signal.aborted) setError(error.message);
    });
    return () => controller.abort();
  }, [attempt]);

  function edit(client) {
    setEditing(client);
    setError('');
    setMessage('');
    requestAnimationFrame(() => editor.current?.elements.name.focus());
  }

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = { name: data.get('name') };
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const file = data.get('photo');
      if (file?.size) payload.photo = await preparePhoto(file);
      else if (data.has('removePhoto')) payload.photo = null;

      const response = await fetch(editing ? `/api/admin/client-directory/${encodeURIComponent(editing.id)}` : '/api/admin/client-directory', {
        method: editing ? 'PUT' : 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not save the client.');
      const savedClient = normalizeClient(result.client);
      setClients(entries => editing
        ? entries.map(client => client.id === editing.id ? savedClient : client)
        : [...entries, savedClient]);
      setMessage(editing ? 'Client updated.' : 'Client added.');
      setEditing(null);
      form.reset();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(client) {
    if (saving || !window.confirm(`Remove ${client.name} from the public client section?`)) return;
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(`/api/admin/client-directory/${encodeURIComponent(client.id)}`, {
        method: 'DELETE', headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Could not delete the client.');
      setClients(entries => entries.filter(entry => entry.id !== client.id));
      if (editing?.id === client.id) setEditing(null);
      setMessage('Client deleted.');
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  const visible = clients?.filter(client => client.name.toLowerCase().includes(filter.trim().toLowerCase()));

  return (
    <section className="mt-8 max-w-4xl space-y-5">
      <h2 className="text-2xl font-bold">Our Clients</h2>
      {error && <p role="alert" className="text-rose-600">{error}</p>}
      {message && <p role="status">{message}</p>}
      {clients === null ? (
        error ? <button type="button" className="underline" onClick={() => { setError(''); setAttempt(value => value + 1); }}>Try again</button>
          : <p role="status">Loading clients…</p>
      ) : (
        <>
          <form key={editing?.id ?? 'new'} ref={editor} onSubmit={save} className="rounded-xl border border-brand-border p-4">
            <fieldset disabled={saving} className="space-y-4">
              <legend className="font-semibold">{editing ? `Edit ${editing.name}` : 'Add a client'}</legend>
              <label className="block text-sm font-semibold">Client name
                <input name="name" required maxLength={120} defaultValue={editing?.name} className={fieldClass} />
              </label>
              <label className="block text-sm font-semibold">Photo or logo
                <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" className={fieldClass} />
              </label>
              {editing?.logoUrl && (
                <label className="flex items-center gap-3 text-sm">
                  <img src={editing.logoUrl} alt="" className="h-10 w-10 object-contain" />
                  <input name="removePhoto" type="checkbox" /> Remove current photo
                </label>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <button type="submit" className="reference-button">{saving ? 'Working…' : editing ? 'Save changes' : 'Add client'}</button>
                {editing && <button type="button" className="text-sm underline" onClick={() => edit(null)}>Cancel edit</button>}
              </div>
            </fieldset>
          </form>
          <label className="block text-sm font-semibold">Search clients
            <input type="search" value={filter} onChange={event => setFilter(event.target.value)} className={fieldClass} />
          </label>
          {visible.length === 0 ? <p>{filter ? 'No matching clients.' : 'No clients to display.'}</p> : (
            <ul className="divide-y divide-brand-border rounded-xl border border-brand-border">
              {visible.map(client => (
                <li key={client.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
                  <div className="flex items-center gap-3">
                    {client.logoUrl ? <img src={client.logoUrl} alt="" loading="lazy" className="h-8 w-8 object-contain" /> : <Building2 size={20} aria-hidden="true" />}
                    <span>{client.name}</span>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <button type="button" disabled={saving} aria-label={`Edit ${client.name}`} className="underline" onClick={() => edit(client)}>Edit</button>
                    <button type="button" disabled={saving} aria-label={`Delete ${client.name}`} className="text-rose-600 underline" onClick={() => remove(client)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
