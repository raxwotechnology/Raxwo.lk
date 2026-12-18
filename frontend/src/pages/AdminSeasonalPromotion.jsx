import { useEffect, useState } from 'react';
import { fetchSeasonalPromotion, getSeasonalCampaign } from '../data/seasonalCampaigns';
import { getTranslation } from '../i18n/translations';

const fieldClass = 'mt-1 block w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink';
const textGroups = [
  ['Headings and description', [
    ['badgeKey', 'Badge', 100], ['headingKey', 'Main heading', 120],
    ['accentHeadingKey', 'Highlighted heading', 120], ['descriptionKey', 'Description', 1000],
  ]],
  ['Offer and countdown text', [
    ['discountLabelKey', 'Discount heading', 80], ['discountSuffix', 'Discount suffix', 25],
    ['supportingTextKey', 'Supporting text', 200], ['countdownHeadingKey', 'Countdown heading', 100],
    ['seasonalDays', 'Days label', 35], ['seasonalHours', 'Hours label', 35],
    ['seasonalMinutes', 'Minutes label', 35], ['seasonalSeconds', 'Seconds label', 35],
  ]],
  ['Buttons and footer', [
    ['primaryCtaKey', 'Primary button label', 60], ['secondaryCtaKey', 'Secondary button label', 60],
    ['footerKey', 'Footer text', 200], ['seasonalTerms', 'Terms link label', 100],
  ]],
];

function colomboInput(date) {
  return new Date(Date.parse(date) + 330 * 60_000).toISOString().slice(0, 19);
}

export default function AdminSeasonalPromotion({ getAuthHeaders, onSave }) {
  const [settings, setSettings] = useState(undefined);
  const [theme, setTheme] = useState('christmas');
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchSeasonalPromotion(controller.signal).then(value => {
      if (controller.signal.aborted) return;
      setSettings(value);
      setTheme(getSeasonalCampaign(value).theme);
    }).catch(error => {
      if (!controller.signal.aborted) setError(error.message);
    });
    return () => controller.abort();
  }, [attempt]);

  const campaign = getSeasonalCampaign(settings);
  const preset = getSeasonalCampaign({ theme });
  function placeholder(field) {
    if (field === 'discountSuffix') return 'OFF';
    return getTranslation('en', preset[field] || field);
  }

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    const form = new FormData(event.currentTarget);
    const date = field => {
      const value = form.get(field);
      return value + (value.length === 16 ? ':00' : '') + '+05:30';
    };
    const payload = {
      theme,
      enabled: form.has('enabled'),
      animationEnabled: form.has('animationEnabled'),
      showCountdown: form.has('showCountdown'),
      discountPercentage: Number(form.get('discountPercentage')),
      startDate: date('startDate'),
      endDate: date('endDate'),
      copy: Object.fromEntries(textGroups.flatMap(([, fields]) => fields.map(([key]) => [key, form.get(key)]))),
    };

    setSaving(true);
    setError('');
    setSaved(false);
    try {
      const response = await fetch('/api/admin/seasonal-promotion', {
        method: 'PUT', headers: getAuthHeaders(), body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not save the banner.');
      setSettings(result.settings);
      onSave(result.settings);
      setSaved(true);
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mt-8 max-w-3xl space-y-4">
      <h2 className="text-2xl font-bold">Homepage Offer Banner</h2>
      {error && <p role="alert" className="text-rose-600">{error}</p>}
      {settings === undefined ? (
        error ? <button type="button" className="underline" onClick={() => { setError(''); setAttempt(value => value + 1); }}>Try again</button>
          : <p role="status">Loading banner settings…</p>
      ) : (
        <form className="space-y-5" onSubmit={save} onChange={() => setSaved(false)}>
          <fieldset disabled={saving} className="grid gap-4 rounded-xl border border-brand-border p-4 sm:grid-cols-2">
            <legend className="px-2 font-semibold">Display and schedule</legend>
            <label className="flex items-center gap-2 sm:col-span-2 font-semibold">
              <input type="checkbox" name="enabled" defaultChecked={campaign.enabled} /> Show on Homepage
            </label>
            <label className="block text-sm font-semibold">Theme
              <select value={theme} onChange={event => setTheme(event.target.value)} className={fieldClass}>
                <option value="christmas">Christmas</option><option value="new-year">New Year</option><option value="general">General</option>
              </select>
            </label>
            <label className="block text-sm font-semibold">Discount percentage
              <input type="number" name="discountPercentage" min="0" max="100" step="1" required defaultValue={campaign.discountPercentage} className={fieldClass} />
            </label>
            {['startDate', 'endDate'].map((field, index) => (
              <label key={field} className="block text-sm font-semibold">{index === 0 ? 'Starts' : 'Ends'} (Sri Lanka time)
                <input type="datetime-local" name={field} step="1" required defaultValue={colomboInput(campaign[field])} className={fieldClass} />
              </label>
            ))}
            <label className="flex items-center gap-2"><input type="checkbox" name="showCountdown" defaultChecked={campaign.showCountdown !== false} /> Show countdown</label>
            <label className="flex items-center gap-2"><input type="checkbox" name="animationEnabled" defaultChecked={campaign.animationEnabled} /> Animate decorations</label>
            <p className="text-sm sm:col-span-2">The banner appears only during the scheduled dates. The discount shown here is promotional copy.</p>
          </fieldset>
          <p className="text-sm">Blank fields use the theme’s translated defaults. Custom text appears in every language.</p>
          {textGroups.map(([group, fields]) => (
            <fieldset key={group} disabled={saving} className="grid gap-4 rounded-xl border border-brand-border p-4 sm:grid-cols-2">
              <legend className="px-2 font-semibold">{group}</legend>
              {fields.map(([key, caption, maxLength]) => (
                <label key={key} className={`block text-sm font-semibold ${key === 'descriptionKey' ? 'sm:col-span-2' : ''}`}>{caption}
                  {key === 'descriptionKey'
                    ? <textarea name={key} rows={3} maxLength={maxLength} defaultValue={campaign.copy?.[key]} placeholder={placeholder(key)} className={fieldClass} />
                    : <input name={key} maxLength={maxLength} defaultValue={campaign.copy?.[key]} placeholder={placeholder(key)} className={fieldClass} />}
                </label>
              ))}

            </fieldset>
          ))}
          <button type="submit" disabled={saving} className="reference-button">{saving ? 'Saving…' : 'Save homepage banner'}</button>
          {saved && <p role="status">Homepage banner settings saved.</p>}
        </form>
      )}
    </section>
  );
}
