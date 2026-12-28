import AdminHeadingText from '../components/AdminHeadingText';
import AdminTable, { AdminRowActions } from '../components/AdminTable';
import { useEffect, useRef, useState } from 'react';
import LeadershipCard from '../components/LeadershipCard';
import { ArrowDown, ArrowUp, Building2 } from 'lucide-react';
import { preparePhoto } from '../data/preparePhoto';
import { fetchClients, normalizeClient } from '../data/clients';
import { clientPhotoOrder } from '../data/clientPhotoOrder';
import '../components/OurProducts.css';

const fieldClass = 'mt-1 block w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink';

export default function AdminClientDirectory({ getAuthHeaders, leadership = false, productLogos = false }) {
  const directory = productLogos ? 'homepage-product-logos' : leadership ? 'leadership-directory' : 'client-directory';
  const label = productLogos ? 'product logo' : leadership ? 'member' : 'client';
  const title = productLogos ? 'Homepage Product Logos' : leadership ? 'Leadership Team' : 'Our Clients';
  const [draft, setDraft] = useState({});
  const [previewFile, setPreviewFile] = useState(null);
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [clients, setClients] = useState(null);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [photoFiles, setPhotoFiles] = useState([]);
  const [photoProgress, setPhotoProgress] = useState('');
  const [attempt, setAttempt] = useState(0);
  const editor = useRef(null);

  useEffect(() => {
    if (!previewFile) {
      setPreviewPhoto(null);
      return;
    }
    const url = URL.createObjectURL(previewFile);
    setPreviewPhoto(url);
    return () => URL.revokeObjectURL(url);
  }, [previewFile]);

  useEffect(() => {
    const controller = new AbortController();
    (directory === 'client-directory'
      ? fetch(`/api/admin/${directory}`, { signal: controller.signal, headers: getAuthHeaders() }).then(async response => {
        if (!response.ok) throw new Error('Could not load the client list.');
        const { clients: entries } = await response.json();
        if (!Array.isArray(entries)) throw new Error('Invalid client list.');
        return entries.map(normalizeClient);
      })
      : fetchClients(controller.signal, directory)).then(entries => {
      if (!controller.signal.aborted) setClients(entries);
    }).catch(error => {
      if (!controller.signal.aborted) setError(error.message);
    });
    return () => controller.abort();
  }, [attempt, directory]);

  function edit(client) {
    setEditing(client);
    setDraft({});
    setPreviewFile(null);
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
    if (leadership) {
      for (const field of ['role', 'summary', 'roleSi', 'summarySi']) payload[field] = data.get(field);
    }
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const file = data.get('photo');
      if (file?.size) payload.photo = await preparePhoto(file, productLogos ? 768 : undefined);
      else if (data.has('removePhoto')) payload.photo = null;

      const response = await fetch(editing ? `/api/admin/${directory}/${encodeURIComponent(editing.id)}` : `/api/admin/${directory}`, {
        method: editing ? 'PUT' : 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || `Could not save the ${label}.`);
      const savedClient = normalizeClient(result.client);
      setClients(entries => editing
        ? entries.map(client => client.id === editing.id ? savedClient : client)
        : [...entries, savedClient]);
      setMessage(editing ? 'Changes saved.' : 'Entry added.');
      setDraft({});
      setPreviewFile(null);
      setEditing(null);
      form.reset();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(client) {
    if (saving || !window.confirm(`Remove ${client.name} from the public ${productLogos ? 'product logo strip' : leadership ? 'leadership team' : 'client section'}?`)) return;
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(`/api/admin/${directory}/${encodeURIComponent(client.id)}`, {
        method: 'DELETE', headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error(`Could not delete the ${label}.`);
      setClients(entries => entries.filter(entry => entry.id !== client.id));
      if (editing?.id === client.id) {
        setEditing(null);
        setDraft({});
        setPreviewFile(null);
      }
      setMessage('Entry deleted.');
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function clientAction(client, action) {
    if (saving) return;
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(`/api/admin/client-directory/${encodeURIComponent(client.id)}/action`, {
        method: 'PATCH', headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not update the client list.');
      const listResponse = await fetch('/api/admin/client-directory', { headers: getAuthHeaders() });
      if (!listResponse.ok) throw new Error('The action succeeded, but the client list could not be refreshed.');
      const { clients: entries } = await listResponse.json();
      setClients(entries.map(normalizeClient));
      setMessage(action === 'hide' ? 'Client hidden from the public directory.' : action === 'show' ? 'Client shown in the public directory.' : 'Client order updated.');
    } catch (actionError) {
      setError(actionError.message);
    } finally {
      setSaving(false);
    }
  }

  async function uploadClientPhotos() {
    if (saving || directory !== 'client-directory') return;
    const filesByName = new Map(photoFiles.map(file => [file.name, file]));
    const missing = clientPhotoOrder.filter(fileName => !filesByName.has(fileName));
    if (missing.length) {
      setError(`Select all 60 logo files from the supplied folder. Missing ${missing.length} files.`);
      return;
    }
    const targets = clientPhotoOrder.slice(3).map((fileName, index) => ({
      clientId: `client-${String(index + 4).padStart(2, '0')}`,
      file: filesByName.get(fileName),
    }));
    if (!targets.every(({ clientId }) => clients.some(client => client.id === clientId))) {
      setError('The live client directory does not match the 60-file logo set. No photos were uploaded.');
      return;
    }
    setSaving(true);
    setError('');
    setMessage('');
    let uploaded = 0;
    try {
      for (const { clientId, file } of targets) {
        const client = clients.find(entry => entry.id === clientId);
        setPhotoProgress(`Uploading ${uploaded + 1} of ${targets.length}: ${client.name}`);
        const photo = await preparePhoto(file);
        const response = await fetch(`/api/admin/client-directory/${encodeURIComponent(clientId)}`, {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: JSON.stringify({ name: client.name, photo }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || `Could not upload the logo for ${client.name}.`);
        const savedClient = normalizeClient(result.client);
        setClients(entries => entries.map(entry => entry.id === clientId ? savedClient : entry));
        uploaded += 1;
      }
      setMessage(`Uploaded logos for ${uploaded} clients. The existing logos for Clients 01–03 were kept.`);
      setPhotoFiles([]);
    } catch (uploadError) {
      setError(`${uploadError.message} ${uploaded} logos were uploaded before the error.`);
    } finally {
      setPhotoProgress('');
      setSaving(false);
    }
  }

  const visible = clients?.filter(client => client.name.toLowerCase().includes(filter.trim().toLowerCase()));

  return (
    <section className="mt-8 max-w-5xl space-y-5">
      <h2 className="text-2xl font-bold"><AdminHeadingText>{title}</AdminHeadingText></h2>
      {error && <p role="alert" className="text-rose-600">{error}</p>}
      {message && <p role="status">{message}</p>}
      {clients === null ? (
        error ? <button type="button" className="underline" onClick={() => { setError(''); setAttempt(value => value + 1); }}>Try again</button>
          : <p role="status">Loading {label}s…</p>
      ) : (
        <>
          <div className={leadership || productLogos ? "grid items-start gap-5 lg:grid-cols-2" : ""}>
          <form key={editing?.id ?? 'new'} ref={editor} onSubmit={save} onChange={leadership || productLogos ? event => {
            const data = new FormData(event.currentTarget);
            setDraft(Object.fromEntries(['name', 'role', 'summary', 'removePhoto'].map(key => [key, data.get(key)])));
            if (event.target.name === 'photo') setPreviewFile(event.target.files[0] || null);
          } : undefined} className="rounded-xl border border-brand-border p-4">
            <fieldset disabled={saving} className="space-y-4">
              <legend className="font-semibold">{editing ? `Edit ${editing.name}` : `Add a ${label}`}</legend>
              <label className="block text-sm font-semibold">{productLogos ? 'Product name' : leadership ? 'Name' : 'Client name'}
                <input name="name" required maxLength={120} defaultValue={editing?.name} className={fieldClass} />
              </label>
              {leadership && <>
                <label className="block text-sm font-semibold">Role
                  <input name="role" required maxLength={120} defaultValue={editing?.role} className={fieldClass} />
                </label>
                <label className="block text-sm font-semibold">Description
                  <textarea name="summary" maxLength={600} defaultValue={editing?.summary} className={fieldClass} />
                </label>
                <label className="block text-sm font-semibold">Sinhala role (optional)
                  <input name="roleSi" maxLength={120} defaultValue={editing?.roleSi} className={fieldClass} />
                </label>
                <label className="block text-sm font-semibold">Sinhala description (optional)
                  <textarea name="summarySi" maxLength={600} defaultValue={editing?.summarySi} className={fieldClass} />
                </label>
              </>}
              <label className="block text-sm font-semibold">{productLogos ? 'Upload logo from device' : 'Photo or logo'}
                <input name="photo" required={productLogos && !editing} type="file" accept="image/jpeg,image/png,image/webp" className={fieldClass} />
              </label>
              {!productLogos && editing?.logoUrl && (
                <label className="flex items-center gap-3 text-sm">
                  <img src={editing.logoUrl} alt="" className="h-10 w-10 object-contain" />
                  <input name="removePhoto" type="checkbox" /> Remove current photo
                </label>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <button type="submit" className="reference-button">{saving ? 'Working…' : editing ? 'Save changes' : `Add ${label}`}</button>
                {editing && <button type="button" className="text-sm underline" onClick={() => edit(null)}>Cancel edit</button>}
              </div>
            </fieldset>
          </form>
          {productLogos && (previewPhoto || editing?.logoUrl) && (
            <section aria-label="Homepage logo preview">
              <h3 className="mb-3 font-semibold"><AdminHeadingText>Logo preview</AdminHeadingText></h3>
              <div className="our-products-group">
                <img src={previewPhoto || editing.logoUrl} alt={(draft.name ?? editing?.name) || 'Product logo'} width="240" height="90" />
              </div>
            </section>
          )}
          {leadership && (
            <section aria-label="Leadership card preview">
              <h3 className="mb-3 font-semibold"><AdminHeadingText>Public card preview</AdminHeadingText></h3>
              <LeadershipCard member={{
                name: (draft.name ?? editing?.name) || 'Member name',
                role: (draft.role ?? editing?.role) || 'Role',
                summary: (draft.summary ?? editing?.summary) || 'Member description',
                logo: previewPhoto || (draft.removePhoto ? null : editing?.logo),
              }} />
            </section>
          )}
          </div>
          {!leadership && !productLogos && <section className="rounded-xl border border-brand-border p-4" aria-labelledby="bulk-client-photos-title">
            <h3 id="bulk-client-photos-title" className="font-semibold">Upload client logos in order</h3>
            <p className="mt-1 text-sm text-brand-muted">Select all 60 supplied PNG files. Clients 01–03 are already matched and will be left unchanged; the other 57 will be uploaded in the supplied folder order.</p>
            <label className="mt-3 block text-sm font-semibold">Client logo files
              <input type="file" multiple accept="image/png" disabled={saving} onChange={event => setPhotoFiles(Array.from(event.target.files || []))} className={fieldClass} />
            </label>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button type="button" disabled={saving || photoFiles.length !== clientPhotoOrder.length} onClick={uploadClientPhotos} className="reference-button">
                {saving ? 'Uploading…' : `Upload 57 client logos${photoFiles.length ? ` (${photoFiles.length} files selected)` : ''}`}
              </button>
              {photoProgress && <p role="status" aria-live="polite">{photoProgress}</p>}
            </div>
          </section>}
          <label className="block text-sm font-semibold">{productLogos ? 'Search product logos' : leadership ? 'Search members' : 'Search clients'}
            <input type="search" value={filter} onChange={event => setFilter(event.target.value)} className={fieldClass} />
          </label>
          {visible.length === 0 ? <p>{filter ? `No matching ${label}s.` : `No ${label}s to display.`}</p> : (
            <AdminTable label={title} columns={[productLogos ? 'Logo' : 'Photo', 'Name', ...(leadership ? ['Role'] : []), 'Actions']}>
              {visible.map(client => (
                <tr key={client.id} aria-selected={editing?.id === client.id}>
                  <td>{client.logoUrl ? <img src={client.logoUrl} alt="" loading="lazy"
                    className={productLogos ? 'h-9 w-24 object-contain' : 'h-8 w-8 object-contain'} /> : <Building2 size={20} aria-hidden="true" />}</td>
                  <th scope="row">{client.name}</th>
                  {leadership && <td>{client.role}</td>}
                  <td>{!leadership && !productLogos ? <div className="flex flex-wrap items-center gap-2">
                    <button type="button" aria-label={`Move ${client.name} up`} title="Move up" disabled={saving || clients.indexOf(client) === 0} onClick={() => clientAction(client, 'up')} className="admin-row-button"><ArrowUp size={16} aria-hidden="true" /></button>
                    <button type="button" aria-label={`Move ${client.name} down`} title="Move down" disabled={saving || clients.indexOf(client) === clients.length - 1} onClick={() => clientAction(client, 'down')} className="admin-row-button"><ArrowDown size={16} aria-hidden="true" /></button>
                    <button type="button" disabled={saving} onClick={() => clientAction(client, client.hidden ? 'show' : 'hide')} className="admin-row-button">{client.hidden ? 'Show' : 'Hide'}</button>
                    <AdminRowActions name={client.name} disabled={saving} onEdit={() => edit(client)} onDelete={() => remove(client)} />
                  </div> : <AdminRowActions name={client.name} disabled={saving} onEdit={() => edit(client)} onDelete={() => remove(client)} />}</td>
                </tr>
              ))}
            </AdminTable>
          )}
        </>
      )}
    </section>
  );
}
