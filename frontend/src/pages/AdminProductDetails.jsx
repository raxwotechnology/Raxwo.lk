import AdminHeadingText from '../components/AdminHeadingText';
import AdminTable, { AdminRowActions } from '../components/AdminTable';
import { useState } from 'react';
import ProductDetailPage from './ProductDetailPage';
import { getDefaultProductModules, getProductAdvantages } from '../data/productDetailDefaults';
import copyFields from '../data/productDetailFields.json';
import { preparePhoto } from '../data/preparePhoto';
import { getTranslation } from '../i18n/translations';

const sections = { overview: 'Overview and pricing', advantages: 'Advantages', walkthrough: 'Operations and modules', cta: 'Closing actions' };
const overviewFields = [
  ['name', 'Product title'], ['subtitle', 'Subtitle'], ['category', 'Category'], ['badge', 'Category badge'],
  ['fullDescription', 'Description'], ['rating', 'Rating'], ['reviewsCount', 'Verified deployments'],
];
const inputClass = 'mt-1 block w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink';
const sectionClass = 'space-y-4 rounded-xl border border-brand-border bg-[var(--card-bg)] p-4';
const deviceNames = { pc: 'PC', tablet: 'Tablet', mobile: 'Mobile' };

function Field({ label, value, onChange, multiline, type = 'text', step, min, max }) {
  const props = { value: value ?? '', onChange: event => onChange(event.target.value), className: inputClass };
  return (
    <label className="block text-sm font-semibold">
      {label}
      {multiline ? <textarea {...props} rows={5} maxLength={2000} /> :
        <input {...props} type={type} step={step} min={min} max={max} maxLength={2000} />}
    </label>
  );
}

function PhotoField({ label, value, onChange, onUpload }) {
  return (
    <div className="space-y-2">
      <Field label={`${label} URL`} value={value?.startsWith('data:') ? '' : value} onChange={onChange} />
      <label className="block text-sm font-semibold">
        Upload {label.toLowerCase()} from device
        <input type="file" accept="image/jpeg,image/png,image/webp" className={inputClass}
          onChange={event => {
            const file = event.target.files[0];
            event.target.value = '';
            if (file) onUpload(file, onChange);
          }} />
      </label>
      {value && <button type="button" className="text-sm underline" onClick={() => onChange('')}>Remove {label.toLowerCase()}</button>}
    </div>
  );
}

function RowsEditor({ title, rows, labels, onChange }) {
  return (
    <div className="space-y-3">
      <h4 className="font-semibold"><AdminHeadingText>{title}</AdminHeadingText></h4>
      {rows.map((row, index) => (
        <div className="grid gap-2 rounded-lg border border-brand-border p-3" key={index}>
          {labels.map((label, column) => (
            <Field key={label} label={`${label} ${index + 1}`} value={row[column]}
              onChange={value => onChange(rows.map((item, rowIndex) => rowIndex === index
                ? labels.map((_, cell) => cell === column ? value : item[cell] ?? '') : item))} />
          ))}
          <button type="button" className="justify-self-start text-sm text-rose-600 underline"
            onClick={() => onChange(rows.filter((_, rowIndex) => rowIndex !== index))}>Remove row {index + 1}</button>
        </div>
      ))}
      <button type="button" className="text-sm font-semibold underline" disabled={rows.length >= 24}
        onClick={() => onChange([...rows, labels.map(() => '')])}>Add row</button>
    </div>
  );
}

function DetailEditor({ product, getAuthHeaders, onProductChange, theme }) {
  const [section, setSection] = useState('overview');
  const [draft, setDraft] = useState(product.detailPage ?? {});
  const [price, setPrice] = useState(String(product.priceLKR ?? ''));
  const [moduleIndex, setModuleIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [status, setStatus] = useState(null);
  const busy = saving || preparing;
  const modules = draft.modules ?? getDefaultProductModules(product);
  const module = modules[moduleIndex];

  const change = (key, value) => {
    setStatus(null);
    setDraft(current => ({ ...current, [key]: value }));
  };
  const changeField = (group, key, value) => {
    setStatus(null);
    setDraft(current => {
      const fields = { ...current[group] };
      if (value === undefined) delete fields[key];
      else fields[key] = value;
      return { ...current, [group]: fields };
    });
  };
  const changeModule = (key, value) => change('modules', modules.map((item, index) =>
    index === moduleIndex ? { ...item, [key]: value } : item));
  const moveModule = offset => {
    const target = moduleIndex + offset;
    const next = [...modules];
    [next[moduleIndex], next[target]] = [next[target], next[moduleIndex]];
    change('modules', next);
    setModuleIndex(target);
  };

  async function upload(file, apply) {
    setPreparing(true);
    setStatus(null);
    try {
      apply(await preparePhoto(file, 1000));
    } catch (error) {
      setStatus({ error: error.message || 'Could not open this photo.' });
    } finally {
      setPreparing(false);
    }
  }

  async function save(event) {
    event.preventDefault();
    if (busy) return;
    setSaving(true);
    setStatus(null);
    try {
      const response = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: 'PUT', headers: getAuthHeaders(),
        body: JSON.stringify({
          detailPage: Object.keys(draft).length ? draft : null,
          ...(price && Number(price) !== product.priceLKR && { priceLKR: Number(price) }),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Could not save product details.');
      setDraft(result.data.detailPage ?? {});
      onProductChange(product.id, result.data);
      setStatus({ message: 'Product detail page saved.' });
    } catch (error) {
      setStatus({ error: error.message });
    } finally {
      setSaving(false);
    }
  }

  function resetSection() {
    setStatus(null);
    setDraft(current => {
      const next = { ...current, copy: { ...current.copy }, visibility: { ...current.visibility } };
      for (const [key] of copyFields[section]) delete next.copy[key];
      delete next.visibility[section];
      if (section === 'overview') {
        delete next.overview;
        delete next.heroImage;
        delete next.heroImageAlt;
      }
      if (section === 'advantages') delete next.advantages;
      if (section === 'walkthrough') delete next.modules;
      return next;
    });
    if (section === 'overview') setPrice(String(product.priceLKR ?? ''));
    if (section === 'walkthrough') setModuleIndex(0);
  }

  const hidden = draft.visibility?.[section] === false;
  const previewProduct = { ...product, priceLKR: Number(price), detailPage: {
    ...draft, visibility: { ...draft.visibility, [section]: true },
  } };

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Product detail sections">
        {Object.entries(sections).map(([key, label]) => (
          <button type="button" key={key} disabled={busy} onClick={() => setSection(key)} aria-pressed={section === key}
            className={`rounded-xl border border-brand-border px-4 py-2 text-sm font-semibold ${section === key ? 'bg-brand-primary text-white' : 'bg-white text-brand-ink'}`}>{label}</button>
        ))}
      </div>
      <a href="#product-detail-preview" className="inline-block text-sm font-semibold underline">Jump to live preview</a>
      <form id="product-detail-editor" onSubmit={save} className="scroll-mt-28 space-y-4">
        <fieldset disabled={busy} className={sectionClass}>
          <legend className="px-2 font-semibold">{sections[section]}</legend>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={!hidden} onChange={event => changeField('visibility', section, event.target.checked)} />
            Show this section on the product page
          </label>
          {section === 'overview' && (
            <div className="grid gap-4 md:grid-cols-2">
              {overviewFields.map(([key, label]) => {
                const numeric = key === 'rating' || key === 'reviewsCount';
                return <Field key={key} label={label} value={draft.overview?.[key] ?? product[key] ?? (numeric ? (key === 'rating' ? 4.9 : 84) : '')}
                  multiline={key === 'fullDescription'} type={numeric ? 'number' : 'text'} min={numeric ? 0 : undefined}
                  max={key === 'rating' ? 5 : key === 'reviewsCount' ? 1000000 : undefined} step={key === 'rating' ? '0.1' : '1'}
                  onChange={value => changeField('overview', key, numeric ? (value === '' ? undefined : Number(value)) : value)} />;
              })}
              <Field label="One-time price (LKR)" type="number" min={1} step="1" value={price} onChange={setPrice} />
              <PhotoField label="Overview photo" value={draft.heroImage} onChange={value => change('heroImage', value)} onUpload={upload} />
              <Field label="Overview photo alt text" value={draft.heroImageAlt} onChange={value => change('heroImageAlt', value)} />
            </div>
          )}
          {section === 'advantages' && (
            <Field label="Advantages (one per line)" multiline value={(draft.advantages ?? getProductAdvantages(product)).join('\n')}
              onChange={value => change('advantages', value.split('\n'))} />
          )}
          <div className="grid gap-4 md:grid-cols-2">
            {copyFields[section].map(([key, label]) => (
              <Field key={key} label={label} value={draft.copy?.[key] ?? (key === 'advantagesAccent' ? '' : getTranslation('en', key))}
                multiline={key.endsWith('Description')} onChange={value => changeField('copy', key, value)} />
            ))}
          </div>
          {section === 'walkthrough' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-end gap-3">
                <button type="button" className="reference-button mt-0!" disabled={modules.length >= 24} onClick={() => {
                  change('modules', [...modules, { title: 'New module', moduleNumber: `MODULE ${String(modules.length + 1).padStart(2, '0')}`, bullets: [] }]);
                  setModuleIndex(modules.length);
                }}>Add module</button>
              </div>
              {modules.length > 0 && (
                <AdminTable label="Product modules" columns={['Module', 'Title', 'Actions']}>
                  {modules.map((item, index) => (
                    <tr key={index} aria-selected={index === moduleIndex}>
                      <td>{item.moduleNumber || index + 1}</td>
                      <th scope="row">{item.title || 'Untitled module'}</th>
                      <td><AdminRowActions name={item.title || `module ${index + 1}`} onEdit={() => setModuleIndex(index)}
                        onDelete={() => {
                          change('modules', modules.filter((_, position) => position !== index));
                          setModuleIndex(current => current > index ? current - 1 : Math.min(current, Math.max(0, modules.length - 2)));
                        }} /></td>
                    </tr>
                  ))}
                </AdminTable>
              )}
              {module && <>
                <div className="flex flex-wrap gap-4 text-sm">
                  <button type="button" className="underline disabled:opacity-50" disabled={moduleIndex === 0} onClick={() => moveModule(-1)}>Move module up</button>
                  <button type="button" className="underline disabled:opacity-50" disabled={moduleIndex === modules.length - 1} onClick={() => moveModule(1)}>Move module down</button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Module badge" value={module.moduleNumber} onChange={value => changeModule('moduleNumber', value)} />
                  <Field label="Module icon" value={module.emoji} onChange={value => changeModule('emoji', value)} />
                  <Field label="Module title" value={module.title} onChange={value => changeModule('title', value)} />
                  <Field label="Module description" multiline value={module.description} onChange={value => changeModule('description', value)} />
                </div>
                <RowsEditor title="Module features" rows={module.bullets.map(bullet => [bullet.label, bullet.text])}
                  labels={['Feature', 'Feature description']} onChange={rows => changeModule('bullets', rows.map(([label, text]) => ({ label, text })))} />
                <div className="grid gap-4 md:grid-cols-3">
                  {Object.entries(deviceNames).map(([mode, label]) => (
                    <PhotoField key={mode} label={`${label} screenshot`} value={module.images?.[mode]}
                      onUpload={upload} onChange={value => changeModule('images', { ...module.images, [mode]: value })} />
                  ))}
                </div>
                <Field label="Screenshot alt text" value={module.imageAlt} onChange={value => changeModule('imageAlt', value)} />
                <WorkflowEditor module={module} onChange={value => changeModule('example', value)} />
              </>}
            </div>
          )}
          <button type="button" className="text-sm underline" onClick={resetSection}>Restore section defaults</button>
        </fieldset>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="reference-button mt-0!" disabled={busy}>{saving ? 'Saving…' : 'Save product details'}</button>
          {preparing && <p role="status">Preparing photo…</p>}
          {status?.error && <p role="alert" className="text-rose-600">{status.error}</p>}
          {status?.message && <p role="status">{status.message}</p>}
        </div>
      </form>
      <section id="product-detail-preview" aria-label="Product detail preview" className="mt-5 scroll-mt-28">
        <a href="#product-detail-editor" className="mb-2 inline-block text-sm font-semibold underline">Back to editor</a>
        <h3 className="mb-2 text-lg font-semibold"><AdminHeadingText>{`Live preview · ${sections[section]}`}</AdminHeadingText></h3>
        {hidden && <p className="mb-2 text-sm">This section is hidden on the public page.</p>}
        <div className="overflow-hidden rounded-xl border border-brand-border">
          <ProductDetailPage product={previewProduct} theme={theme} previewSection={section}
            previewModule={section === 'walkthrough' && module ? moduleIndex : undefined} />
        </div>
      </section>
    </>
  );
}

function WorkflowEditor({ module, onChange }) {
  const example = module.example ?? ['', [], '', ''];
  const change = (index, value) => onChange(example.map((item, position) => position === index ? value : item));
  return (
    <div className="space-y-3">
      <h4 className="font-semibold"><AdminHeadingText>Sample workflow</AdminHeadingText></h4>
      <Field label="Workflow title" value={example[0]} onChange={value => change(0, value)} />
      <RowsEditor title="Workflow fields" rows={example[1]} labels={['Field name', 'Sample value']} onChange={rows => change(1, rows)} />
      <Field label="What you do" value={example[2]} onChange={value => change(2, value)} />
      <Field label="What you get" value={example[3]} onChange={value => change(3, value)} />
      {module.example && <button type="button" className="text-sm underline" onClick={() => onChange(null)}>Remove sample workflow</button>}
    </div>
  );
}

export default function AdminProductDetails({ products, theme, getAuthHeaders, onProductChange }) {
  const [productId, setProductId] = useState('');
  const [search, setSearch] = useState('');
  const catalog = [...new Map(products.map(product => [product.id, product])).values()];
  const product = catalog.find(item => item.id === productId) ?? catalog[0];
  const query = search.trim().toLowerCase();
  const matches = catalog.filter(item =>
    [item.name, item.subtitle, item.category].some(value => value?.toLowerCase().includes(query)));
  const currentMatches = matches.some(item => item.id === product?.id);

  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-2xl font-bold"><AdminHeadingText>Product Detail Pages</AdminHeadingText></h2>
      {product ? <>
        <label className="block max-w-sm text-sm font-semibold">Search products
          <input type="search" className={inputClass} value={search} placeholder="Search by name or category"
            onChange={event => setSearch(event.target.value)} />
        </label>
        {query && <p role="status" className="text-sm">{matches.length === 0 ? 'No matching products.' : `${matches.length} matching ${matches.length === 1 ? 'product' : 'products'}`}</p>}
        <label className="block max-w-sm text-sm font-semibold">Product
          <select className={inputClass} value={product.id} onChange={event => setProductId(event.target.value)}>
            {!currentMatches && <option value={product.id}>{product.name} (currently editing)</option>}
            {matches.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <DetailEditor key={product.id} product={product} theme={theme} getAuthHeaders={getAuthHeaders} onProductChange={onProductChange} />
      </> : <p>Add a software product to edit its detail page.</p>}
    </section>
  );
}
