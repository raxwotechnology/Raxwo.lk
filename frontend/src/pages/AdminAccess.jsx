import { useEffect, useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import AdminDashboardPage from './AdminDashboardPage';

const isAdmin = (user) => ['super_admin', 'sales_admin'].includes(user?.role);
const inputClass = 'mt-2 block w-full rounded-[10px] border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-link';

function AccessPanel({ children }) {
  return (
    <section className="reference-section reference-tint">
      <div className="mx-auto max-w-md rounded-[var(--site-corner)] border border-brand-border bg-white p-6 shadow-sm sm:p-8">
        <span className="reference-label inline-flex! items-center gap-2">
          <Lock aria-hidden="true" className="h-4 w-4 text-brand-accent" /> Raxwo Admin
        </span>
        {children}
      </div>
    </section>
  );
}

export function AdminSignInPage({ onLoginSuccess, lang }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const copy = (en, si) => lang === 'si' ? si : en;

  async function signIn(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), password: form.get('password') }),
      });
      if (response.status === 429) throw new Error(copy(
        'Too many attempts. Try again in a few minutes.',
        'උත්සාහ වාර ගණන වැඩියි. මිනිත්තු කිහිපයකින් නැවත උත්සාහ කරන්න.',
      ));
      if (response.status === 401 || response.status === 403) throw new Error(copy(
        'The email or password did not match an administrator account.',
        'Email එක හෝ Password එක Admin ගිණුමකට ගැළපුණේ නැහැ.',
      ));
      if (!response.ok) throw new Error();
      const { user, token } = await response.json();
      if (!token || !isAdmin(user)) throw new Error(copy(
        'An administrator account is required.',
        'Admin ගිණුමක් අවශ්‍යයි.',
      ));
      localStorage.setItem('raxwo_token', token);
      localStorage.setItem('raxwo_user', JSON.stringify(user));
      onLoginSuccess(user);
    } catch (err) {
      setError(err.message && err.message !== 'Failed to fetch' && err.message !== 'Load failed'
        ? err.message
        : copy('Sign-in is unavailable right now. Try again shortly.', 'දැනට Sign in කළ නොහැක. ටික වේලාවකින් නැවත උත්සාහ කරන්න.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AccessPanel>
      <h1 className="reference-title">{copy('Admin', 'Admin')} <span className="reference-accent inline">{copy('sign-in', 'Sign in')}</span></h1>
      <form className="mt-5 space-y-4" onSubmit={signIn}>
        <label className="block text-sm font-semibold">
          {copy('Email address', 'Email ලිපිනය')}
          <input className={inputClass} name="email" type="email" autoComplete="username" required />
        </label>
        <label className="block text-sm font-semibold">
          {copy('Password', 'මුරපදය')}
          <input className={inputClass} name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <button type="submit" className="reference-button mt-2! w-full justify-center gap-2 disabled:opacity-60" disabled={loading}>
          {loading ? copy('Signing in…', 'Sign in වෙමින්…') : copy('Sign in', 'Sign in කරන්න')}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </form>
    </AccessPanel>
  );
}

export function AdminAccess({ onSessionExpired, onLogout, theme, onProductChange, onFooterProductsSave, onSeasonalPromotionSave }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('raxwo_token');
    if (!token) {
      onSessionExpired();
      return;
    }
    const controller = new AbortController();

    async function verifySession() {
      try {
        const response = await fetch('/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if ([401, 403, 404].includes(response.status)) {
          onSessionExpired();
          return;
        }
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (controller.signal.aborted) return;
        if (!data.success || !isAdmin(data.user)) {
          onSessionExpired();
          return;
        }
        // Match login's id representation after a MongoDB-backed session lookup.
        setUser({ ...data.user, id: data.user.id || data.user._id });
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }

    verifySession();
    return () => controller.abort();
  }, [attempt, onSessionExpired]);

  if (user) return <AdminDashboardPage theme={theme} currentUser={user} onLogout={onLogout} onProductChange={onProductChange} onFooterProductsSave={onFooterProductsSave} onSeasonalPromotionSave={onSeasonalPromotionSave} />;

  return (
    <AccessPanel>
      <h1 className="reference-title">Admin Portal</h1>
      <p className="home-copy mt-3" role="status">
        {error ? 'Could not verify your session.' : 'Checking your session…'}
      </p>
      {error && (
        <div className="flex flex-wrap gap-3">
          <button type="button" className="reference-button" onClick={() => {
            setError(false);
            setAttempt(attempt + 1);
          }}>Try again</button>
          <button type="button" className="reference-button" onClick={onLogout}>Sign out</button>
        </div>
      )}
    </AccessPanel>
  );
}
