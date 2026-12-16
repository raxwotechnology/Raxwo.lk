import { useState } from 'react';

const inputClass = 'mt-2 w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink';

export default function AdminCreateAccount({ getAuthHeaders }) {
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function createAccount(event) {
    event.preventDefault();
    if (saving) return;

    const form = event.currentTarget;
    const account = Object.fromEntries(new FormData(form));
    setSaving(true);
    setFeedback(null);
    try {
      const response = await fetch('/api/admin/accounts', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(account)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not create the account.');
      form.reset();
      setFeedback({ message: `Created an admin account for ${result.account.email}.` });
    } catch (error) {
      setFeedback({ error: error.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mt-8 max-w-xl">
      <h2 className="text-xl font-bold">Create admin account</h2>
      <form onSubmit={createAccount} className="mt-5">
        <fieldset disabled={saving} className="space-y-4">
          <label className="block text-sm font-semibold">
            Full name
            <input name="name" autoComplete="off" required maxLength={100} className={inputClass} />
          </label>
          <label className="block text-sm font-semibold">
            Email address
            <input name="email" type="email" autoComplete="off" required maxLength={254} className={inputClass} />
          </label>
          <label className="block text-sm font-semibold">
            Role
            <select name="role" defaultValue="sales_admin" className={inputClass}>
              <option value="sales_admin">Sales admin</option>
              <option value="super_admin">Super admin</option>
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Password
            <input name="password" type="password" autoComplete="new-password" required minLength={16} maxLength={72} className={inputClass} />
            <span className="mt-1 block font-normal">Use at least 16 characters.</span>
          </label>
          <button type="submit" className="reference-button disabled:opacity-60">
            {saving ? 'Creating account…' : 'Create Account'}
          </button>
        </fieldset>
        {feedback?.error && <p className="mt-3 text-sm font-semibold text-rose-600" role="alert">{feedback.error}</p>}
        {feedback?.message && <p className="mt-3 text-sm font-semibold" role="status">{feedback.message}</p>}
      </form>
    </section>
  );
}
