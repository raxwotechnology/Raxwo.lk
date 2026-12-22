import AdminHeadingText from './AdminHeadingText';
import { useEffect, useRef, useState } from 'react';

const inputClass = 'mt-1 block w-full rounded-lg border border-brand-border bg-[var(--card-bg)] px-3 py-2';

export default function AdminAccountSettings({ email, onClose, onSaved }) {
  const dialog = useRef(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    const form = new FormData(event.currentTarget);
    const newPassword = form.get('newPassword');
    if (newPassword !== form.get('confirmPassword')) {
      setError('The new passwords must match.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/auth/admin-credentials', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('raxwo_token') || ''}`,
        },
        body: JSON.stringify({
          email: form.get('email'),
          currentPassword: form.get('currentPassword'),
          ...(newPassword && { newPassword }),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not update your account.');
      onSaved();
    } catch (error) {
      setError(error.message || 'Could not update your account.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog ref={dialog} aria-labelledby="admin-account-title"
      className="admin-account-settings m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border border-brand-border bg-[var(--card-bg)] p-6 text-[var(--text-main)] shadow-xl backdrop:bg-[var(--brand-header)]/70"
      onCancel={event => { event.preventDefault(); if (!saving) onClose(); }}>
      <h2 id="admin-account-title" className="text-xl font-bold"><AdminHeadingText>Change email or password</AdminHeadingText></h2>
      <p className="mt-2 text-sm">You’ll sign in again after saving. Leave the new password fields blank to change only your email.</p>
      <form className="mt-5 space-y-3" onSubmit={save}>
        <fieldset className="space-y-3" disabled={saving}>
          <label className="block text-sm font-semibold">Email address
            <input type="email" name="email" autoComplete="username" required maxLength={254} defaultValue={email} className={inputClass} />
          </label>
          <label className="block text-sm font-semibold">Current password
            <input type="password" name="currentPassword" autoComplete="current-password" required className={inputClass} />
          </label>
          <label className="block text-sm font-semibold">New password
            <input type="password" name="newPassword" autoComplete="new-password" minLength={16} maxLength={72}
              aria-describedby="admin-password-hint" className={inputClass} />
          </label>
          <p id="admin-password-hint" className="text-sm">Use at least 16 characters.</p>
          <label className="block text-sm font-semibold">Confirm new password
            <input type="password" name="confirmPassword" autoComplete="new-password" maxLength={72} className={inputClass} />
          </label>
        </fieldset>
        {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="reference-button mt-0!" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
          <button type="button" className="px-2 py-2 text-sm font-semibold underline" disabled={saving} onClick={onClose}>Cancel</button>
        </div>
      </form>
    </dialog>
  );
}
