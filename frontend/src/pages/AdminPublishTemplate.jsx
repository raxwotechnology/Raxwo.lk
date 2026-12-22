import AdminHeadingText from '../components/AdminHeadingText';
import AdminTable, { AdminRowActions } from '../components/AdminTable';
import { useEffect, useState } from 'react';
import AdminCatalogPreview from '../components/AdminCatalogPreview';
import { togglePlanFeature } from '../data/pricingPlans';
import { preparePhoto } from '../data/preparePhoto';
import { portfolioCategories } from '../data/portfolio';

const templates = {
  portfolio: {
    title: 'New portfolio project', endpoint: '/api/admin/portfolio-projects', page: 'Portfolio',
    groups: [
      ['Portfolio card', [
        ['title', 'Project title', 'text', true], ['subtitle', 'Subtitle', 'text', true],
        ['categoryId', 'Category', 'select', true, portfolioCategories.filter(item => item.id !== 'all').map(item => [item.id, item.name])],
        ['coverImage', 'Cover image URL', 'text', true], ['coverImageAlt', 'Cover image alt text'],
        ['features', 'Feature tags', 'lines', true], ['websiteUrl', 'Client website URL', 'url'],
      ]],
      ['Client details', [
        ['companyName', 'Company name', 'text', true], ['location', 'Company location', 'text', true],
        ['companyLogo', 'Company logo URL'],
      ]],
      ['Testimonial (optional)', [
        ['quote', 'Testimonial', 'textarea'], ['clientName', 'Author name'], ['designation', 'Author position'],
        ['avatar', 'Author photo URL'], ['rating', 'Star rating', 'select', false, [1, 2, 3, 4, 5].map(value => [value, value]), 5],
      ]],
      ['Case study', [
        ['overview', 'Project overview', 'textarea', true], ['result', 'Project result', 'textarea', true],
        ['solution', 'Our solution', 'textarea', true], ['requirements', 'Client requirements', 'lines'],
        ['services', 'Services provided', 'lines'], ['gallery', 'Additional gallery image URLs', 'lines'],
        ['detailsUrl', 'More details URL', 'url'],
      ]],
    ],
  },
  plan: {
    title: 'New pricing plan', endpoint: '/api/admin/pricing-plans', page: 'Pricing',
    groups: [
      ['Pricing card', [
        ['displayName', 'Plan name', 'text', true], ['emoji', 'Icon or emoji'],
        ['tagline', 'Short description', 'textarea', true],
        ['priceType', 'Price type', 'select', true, [['fixed', 'Fixed one-time price'], ['offset', 'Based on product price'], ['quote', 'Custom quote']]],
        ['priceOffsetLKR', 'Amount added to product price (LKR)', 'number', true],
        ['priceLKR', 'Price (LKR)', 'number', true], ['features', 'Included features', 'lines', true],
        ['support', 'Support details'], ['popular', 'Show Most Popular badge', 'checkbox'],
      ]],
    ],
  },
  product: {
    title: 'New software product', endpoint: '/api/admin/software-products', page: 'Software Products',
    groups: [
      ['Product card', [
        ['name', 'Product name', 'text', true], ['subtitle', 'Subtitle', 'text', true],
        ['category', 'Category', 'text', true], ['badge', 'Badge label'],
        ['image', 'Product image URL', 'text', true], ['tagline', 'Card description', 'textarea', true],
        ['features', 'Product features', 'lines', true], ['techStack', 'Technology stack', 'lines', true],
        ['priceLKR', 'Price (LKR)', 'number', true], ['priceUSD', 'Price (USD)', 'number', true],
      ]],
      ['Product details', [
        ['fullDescription', 'Detailed description', 'textarea', true], ['audience', 'Who it is for', 'lines'],
        ['demoUrl', 'Live demo URL or page anchor'],
      ]],
    ],
  },
};

const photoFields = {
  portfolio: { coverImage: 'cover photo', companyLogo: 'company logo', avatar: 'author photo', gallery: 'gallery photo' },
  product: { image: 'product photo' },
};
const isDevicePhoto = value => value?.startsWith('data:image/');
const gallerySources = entry => entry?.caseStudy?.gallery?.slice(1).map(image => image.src) ?? [];

const fieldClass = 'mt-1 block w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-brand-ink focus-visible:outline-brand-link';

function TemplateField({ field, value, onPriceTypeChange, onTextChange }) {
  const [name, label, type = 'text', required = false, options = [], defaultValue = ''] = field;
  if (type === 'checkbox') {
    return <label className="flex items-center gap-2 self-center text-sm font-semibold"><input name={name} type="checkbox" defaultChecked={value === true} />{label}</label>;
  }

  const props = { name, required, className: fieldClass };
  const multiline = type === 'textarea' || type === 'lines';
  return (
    <label className={`block text-sm font-semibold ${multiline ? 'sm:col-span-2' : ''}`}>
      {label}
      {type === 'select' ? (
        <select {...props} defaultValue={value ?? (defaultValue || options[0][0])} onChange={name === 'priceType' ? onPriceTypeChange : undefined}>
          {options.map(([value, caption]) => <option key={value} value={value}>{caption}</option>)}
        </select>
      ) : multiline ? (
        <textarea {...props} {...(onTextChange
          ? { value: value ?? '', onChange: event => onTextChange(event.target.value) }
          : { defaultValue: value ?? '' })} rows={5} maxLength={4000} placeholder={type === 'lines' ? 'One per line' : undefined} />
      ) : (
        <input {...props} defaultValue={value ?? ''} type={type} min={type === 'number' ? (name === 'priceUSD' ? '0.01' : name === 'priceOffsetLKR' ? '0' : '1') : undefined}
          step={type === 'number' ? (name === 'priceUSD' ? '0.01' : '1') : undefined} />
      )}
    </label>
  );
}

const entryName = entry => entry.title || entry.displayName || entry.name;

function formValues(entry, kind) {
  if (!entry) return {};
  const values = { ...entry, features: (entry.features ?? []).join('\n') };
  if (kind === 'plan') return { ...values, productId: entry.productId ?? '',
    priceType: entry.priceOffsetLKR != null ? 'offset' : entry.priceLKR === null ? 'quote' : 'fixed',
  };
  if (kind === 'product') return {
    ...values, audience: entry.audience?.join('\n'), techStack: entry.techStack?.join('\n'),
  };
  return {
    ...values,
    ...entry.testimonial,
    companyName: entry.company.name,
    location: entry.company.location,
    companyLogo: entry.company.logo,
    overview: entry.caseStudy.overview,
    result: entry.caseStudy.result,
    solution: entry.caseStudy.solution,
    requirements: entry.caseStudy.requirements.join('\n'),
    services: entry.caseStudy.services.join('\n'),
    gallery: gallerySources(entry).filter(src => !isDevicePhoto(src)).join('\n'),
  };
}

export default function AdminPublishTemplate({ kind, getAuthHeaders, onProductChange, theme, products = [] }) {
  const template = templates[kind];
  const uploadFields = photoFields[kind];
  const [entries, setEntries] = useState(null);
  const [search, setSearch] = useState('');
  const [loadError, setLoadError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [priceType, setPriceType] = useState('fixed');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [draft, setDraft] = useState({});
  const [photos, setPhotos] = useState({});
  const [galleryUploads, setGalleryUploads] = useState([]);
  const [preparing, setPreparing] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const busy = saving || preparing;
  const values = formValues(editing, kind);
  const productNames = new Map(products.map(product => [product.id, product.name]));
  const selectedProduct = products.find(product => product.id === (draft.productId ?? values.productId));
  const previewDraft = { ...values, ...draft, ...photos, priceType, galleryUploads };
  if (uploadFields) {
    for (const name of Object.keys(uploadFields)) {
      if (isDevicePhoto(values[name]) && !photos[name] && !(name in draft)) previewDraft[name] = '';
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem('raxwo_token') || '';
    fetch(template.endpoint, { headers: { Authorization: `Bearer ${token}` }, signal: controller.signal })
      .then(async response => {
        if (response.status === 404) throw new Error('The backend does not have this publishing route. Restart the local server or update the deployed backend.');
        if (response.status === 401 || response.status === 403) throw new Error('Sign in again as a Super Admin to manage published entries.');
        if (!response.ok) throw new Error('Could not load the published entries.');
        const result = await response.json();
        if (!Array.isArray(result.data)) throw new Error('Could not load the published entries.');
        if (!controller.signal.aborted) setEntries(result.data);
      })
      .catch(error => {
        if (!controller.signal.aborted) setLoadError(error.message || 'Could not load the published entries.');
      });
    return () => controller.abort();
  }, [template.endpoint, attempt]);

  function selectEntry(entry) {
    setEditing(entry);
    const fields = formValues(entry, kind);
    setPhotos(uploadFields ? Object.fromEntries(
      Object.keys(uploadFields).filter(name => name !== 'gallery' && isDevicePhoto(fields[name])).map(name => [name, fields[name]])
    ) : {});
    setGalleryUploads(kind === 'portfolio' ? gallerySources(entry).filter(isDevicePhoto) : []);
    setPhotoError('');
    setDraft({});
    setPriceType(fields.priceType ?? 'fixed');
    setConfirmDelete(null);
    setError('');
    setMessage('');
  }

  async function uploadPhoto(event, name) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file || busy) return;
    setPhotoError('');
    setPreparing(true);
    try {
      const image = await preparePhoto(file, ['coverImage', 'gallery', 'image'].includes(name) ? 768 : 192);
      if (name === 'gallery') {
        setGalleryUploads(current => current.includes(image) ? current : [...current, image]);
      } else {
        setPhotos(current => ({ ...current, [name]: image }));
      }
    } catch (error) {
      setPhotoError(error instanceof Error && error.name === 'Error' ? error.message : 'This image could not be opened.');
    } finally {
      setPreparing(false);
    }
  }

  async function save(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (uploadFields) Object.assign(data, photos);
    if (kind === 'portfolio') data.galleryUploads = galleryUploads;
    if (kind === 'plan') data.popular = data.popular === 'on';
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(editing ? `${template.endpoint}/${editing.id}` : template.endpoint, {
        method: editing ? 'PUT' : 'POST', headers: getAuthHeaders(), body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Could not save this entry.');
      setEntries(entries => editing
        ? entries.map(entry => entry.id === editing.id ? result.data : entry)
        : [...entries, result.data]);
      if (kind === 'product') onProductChange(result.data.id, result.data);
      setMessage(editing
        ? `${entryName(result.data)} was updated.`
        : `${entryName(result.data)} is now published on the public ${template.page} page.`);
      form.reset();
      setDraft({});
      setPhotos({});
      setGalleryUploads([]);
      setPhotoError('');
      setEditing(null);
      setPriceType('fixed');
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(entry) {
    if (busy) return;
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const response = await fetch(`${template.endpoint}/${entry.id}`, {
        method: 'DELETE', headers: getAuthHeaders(),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Could not delete this entry.');
      setEntries(entries => entries.filter(item => item.id !== entry.id));
      if (kind === 'product') onProductChange(entry.id, null);
      if (editing?.id === entry.id) selectEntry(null);
      setConfirmDelete(null);
      setMessage(`${entryName(entry)} was deleted from the public ${template.page} page.`);
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  const entryContext = entry => kind === 'plan'
    ? (entry.productId ? productNames.get(entry.productId) ?? entry.productId : 'All products')
    : entry.category || portfolioCategories.find(category => category.id === entry.categoryId)?.name || '—';
  const visibleEntries = entries?.filter(entry =>
    `${entryName(entry)} ${entryContext(entry)}`.toLowerCase().includes(search.trim().toLowerCase()));
  function openEditor(entry) {
    selectEntry(entry);
    document.getElementById('catalog-editor-heading')?.scrollIntoView({ block: 'start' });
  }

  return (
    <section className="mt-8 max-w-7xl space-y-6 text-[var(--text-main)]">
      <section aria-labelledby="published-entries-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="published-entries-heading" className="font-bold"><AdminHeadingText>{template.page}</AdminHeadingText></h2>
          <button type="button" className="reference-button mt-0!" disabled={busy || entries === null}
            onClick={() => openEditor(null)}>{template.title}</button>
        </div>
        {entries?.length > 0 && <label className="mt-3 block max-w-sm font-semibold">Search {template.page.toLowerCase()}
          <input type="search" className={fieldClass} value={search} onChange={event => setSearch(event.target.value)} />
        </label>}
        {loadError ? (
          <p role="alert" className="mt-3">{loadError} <button type="button" className="underline" onClick={() => {
            setLoadError('');
            setAttempt(value => value + 1);
          }}>Try again</button></p>
        ) : entries === null ? (
          <p role="status" className="mt-3">Loading published entries…</p>
        ) : entries.length === 0 ? (
          <p className="mt-3">No entries have been published with this template.</p>
        ) : (
          visibleEntries.length === 0 ? <p className="mt-3">No matching entries.</p> :
          <AdminTable label={`${template.page} entries`} columns={['Name', kind === 'plan' ? 'Product' : 'Category', 'Actions']}>
            {visibleEntries.map(entry => (
              <tr key={entry.id} aria-selected={editing?.id === entry.id}>
                <th scope="row">{entryName(entry)}</th>
                <td>{entryContext(entry)}</td>
                <td>
                  {confirmDelete?.id === entry.id ? (
                    <div className="admin-row-actions">
                      <span>Remove from the public page?</span>
                      <button type="button" className="admin-row-button admin-row-danger" disabled={busy} onClick={() => remove(entry)}>Confirm delete</button>
                      <button type="button" className="admin-row-button" disabled={busy} onClick={() => setConfirmDelete(null)}>Cancel</button>
                    </div>
                  ) : <AdminRowActions name={entryName(entry)} disabled={busy} onEdit={() => openEditor(entry)} onDelete={() => {
                    setConfirmDelete(entry);
                    setError('');
                    setMessage('');
                  }} />}
                </td>
              </tr>
            ))}
          </AdminTable>
        )}
      </section>

      {error && <p role="alert" className="text-rose-600">{error}</p>}
      {message && <p role="status">{message}</p>}
      <h2 id="catalog-editor-heading" className="scroll-mt-32 text-2xl font-bold"><AdminHeadingText>{editing ? `Edit ${entryName(editing)}` : template.title}</AdminHeadingText></h2>
      <div className={`grid items-start gap-8 ${kind === 'plan'
        ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]'
        : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]'}`}>
        <form key={editing?.id ?? 'new'} className="min-w-0 space-y-6" onSubmit={save}
          onChange={event => {
            const fields = new FormData(event.currentTarget);
            const name = event.target.name;
            if (photos[name]) {
              setPhotos(current => {
                const next = { ...current };
                delete next[name];
                return next;
              });
            }
            setDraft({ ...Object.fromEntries(fields), popular: fields.has('popular') });
          }}
        >
          {template.groups.map(([title, fields]) => (
            <fieldset key={title} disabled={busy || entries === null} className="grid gap-4 rounded-2xl border border-brand-border bg-[var(--card-bg)] p-5 sm:grid-cols-2">
              <legend className="px-2 font-semibold">{title}</legend>
              {kind === 'plan' && (
                <label className="block text-sm font-semibold sm:col-span-2">
                  Product
                  <select name="productId" defaultValue={values.productId ?? ''} className={fieldClass}>
                    <option value="">All products</option>
                    {values.productId && !productNames.has(values.productId) && <option value={values.productId}>{values.productId}</option>}
                    {[...productNames].map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                  </select>
                </label>
              )}
              {fields.filter(([name]) =>
                (name !== 'priceLKR' || priceType === 'fixed') && (name !== 'priceOffsetLKR' || priceType === 'offset')
              ).map(field => {
                const [name, label, type] = field;
                const photoLabel = uploadFields?.[name];
                const input = <TemplateField field={photos[name] || (editing && name === 'image') ? [name, label, type, false] : field}
                  value={kind === 'plan' && name === 'features' ? previewDraft.features
                    : photoLabel && isDevicePhoto(values[name]) ? '' : values[name]}
                  onTextChange={kind === 'plan' && name === 'features'
                    ? features => setDraft(prev => ({ ...prev, features })) : undefined}
                  onPriceTypeChange={event => setPriceType(event.target.value)} />;
                if (!photoLabel) return <div key={name} className="contents">{input}</div>;
                return (
                  <div key={name} className={name === 'gallery' ? 'sm:col-span-2' : ''}>
                    {input}
                    <label className="mt-2 block text-sm font-semibold">
                      Upload {photoLabel} from device
                      <input type="file" accept="image/jpeg,image/png,image/webp" className={fieldClass}
                        disabled={name === 'gallery' && galleryUploads.length >= 8}
                        onChange={event => uploadPhoto(event, name)} />
                    </label>
                    {photos[name] && <button type="button" className="mt-1 text-sm underline" onClick={() => {
                      setPhotos(current => {
                        const next = { ...current };
                        delete next[name];
                        return next;
                      });
                    }}>Remove uploaded {photoLabel}</button>}
                    {name === 'gallery' && galleryUploads.length > 0 && (
                      <ul className="mt-2 flex flex-wrap gap-3">
                        {galleryUploads.map((src, index) => (
                          <li key={src} className="flex flex-col gap-1">
                            <img src={src} alt={`Uploaded gallery photo ${index + 1}`} className="h-16 w-24 rounded object-cover" />
                            <button type="button" className="text-sm underline" onClick={() => setGalleryUploads(current => current.filter(item => item !== src))}>Remove photo {index + 1}</button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </fieldset>
          ))}
          {preparing && <p role="status">Preparing photo…</p>}
          {photoError && <p role="alert" className="text-rose-600">{photoError}</p>}
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={busy || entries === null} className="reference-button disabled:opacity-60">
              {saving ? 'Working…' : editing ? 'Save changes' : 'Publish'}
            </button>
            {editing && <button type="button" disabled={busy} className="text-sm font-semibold underline" onClick={() => selectEntry(null)}>Cancel edit</button>}
          </div>
        </form>
        <AdminCatalogPreview kind={kind} draft={previewDraft} theme={theme}
          plans={kind === 'plan' ? entries?.filter(entry => entry.id !== editing?.id) : undefined}
          product={selectedProduct}
          baselineFeatures={kind === 'plan' ? editing?.features : undefined}
          onToggleFeature={kind === 'plan' && !busy && entries !== null ? label => {
            setDraft(prev => ({
              ...prev,
              features: togglePlanFeature(prev.features ?? values.features ?? '', label),
            }));
          } : undefined} />
      </div>
    </section>
  );
}
