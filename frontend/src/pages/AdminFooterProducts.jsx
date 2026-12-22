import AdminHeadingText from '../components/AdminHeadingText';
import AdminTable from '../components/AdminTable';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { defaultFooterProducts, defaultFooterProductIds, fetchFooterProductIds } from '../data/footerProducts';
import { getTranslation } from '../i18n/translations';

export default function AdminFooterProducts({ products, getAuthHeaders, onSave }) {
  const [ids, setIds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const labels = new Map(products.map(product => [product.id, product.name]));
  for (const { id, label } of defaultFooterProducts) labels.set(id, getTranslation('en', label));

  useEffect(() => {
    const controller = new AbortController();
    fetchFooterProductIds(controller.signal)
      .then(productIds => {
        if (!controller.signal.aborted) setIds(productIds ?? defaultFooterProductIds);
      })
      .catch(error => {
        if (!controller.signal.aborted) setError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);

  function change(next) {
    setIds(next);
    setError('');
    setMessage('');
  }

  function move(index, step) {
    const next = [...ids];
    const destination = index + step;
    [next[index], next[destination]] = [next[destination], next[index]];
    change(next);
  }

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch('/api/admin/footer-products', {
        method: 'PUT', headers: getAuthHeaders(), body: JSON.stringify({ productIds: ids }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not save the footer products.');
      onSave(result.productIds);
      setMessage('Footer product order saved.');
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  const hidden = [...labels].filter(([id]) => !ids?.includes(id));

  return (
    <section className="mt-8 max-w-3xl space-y-4">
      <h2 className="text-2xl font-bold"><AdminHeadingText>Footer Products</AdminHeadingText></h2>
      <p className="text-sm">Products at the top appear first in the footer. All Software Products stays at the top.</p>
      {loading && <p role="status">Loading footer products…</p>}
      {error && <p role="alert" className="text-rose-600">{error}</p>}
      {!loading && !ids && <button type="button" className="underline" onClick={() => {
        setLoading(true);
        setError('');
        setAttempt(value => value + 1);
      }}>Try again</button>}
      {ids && (
        <form onSubmit={save} className="space-y-4">
          <fieldset disabled={saving} className="space-y-4">
            {ids.length > 0 ? (
              <AdminTable label="Footer product order" columns={['Position', 'Product', 'Actions']}>
                {ids.map((id, index) => (
                  <tr key={id}>
                    <td>{index + 1}</td>
                    <th scope="row">{labels.get(id) || id}</th>
                    <td><div className="admin-row-actions">
                      <button type="button" aria-label={`Move ${labels.get(id) || id} up`} disabled={index === 0} onClick={() => move(index, -1)} className="admin-row-button"><ArrowUp size={16} /></button>
                      <button type="button" aria-label={`Move ${labels.get(id) || id} down`} disabled={index === ids.length - 1} onClick={() => move(index, 1)} className="admin-row-button"><ArrowDown size={16} /></button>
                      <button type="button" className="admin-row-button" onClick={() => change(ids.filter(item => item !== id))}>Hide</button>
                    </div></td>
                  </tr>
                ))}
              </AdminTable>
            ) : <p>No individual products are shown.</p>}
            {hidden.length > 0 && (
              <label className="block text-sm font-semibold">
                Add a product to the footer
                <select value="" className="mt-1 block w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink"
                  onChange={event => { if (event.target.value) change([...ids, event.target.value]); }}>
                  <option value="">Choose a product</option>
                  {hidden.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                </select>
              </label>
            )}
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="reference-button">{saving ? 'Saving…' : 'Save footer order'}</button>
              <button type="button" className="text-sm underline" onClick={() => change([...defaultFooterProductIds])}>Restore default list</button>
            </div>
          </fieldset>
          {message && <p role="status">{message}</p>}
        </form>
      )}
    </section>
  );
}
