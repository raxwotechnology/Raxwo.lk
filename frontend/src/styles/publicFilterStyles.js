// Keep the approved Pricing field utilities shared with public filters.
// Spacing between fields and their labels belongs to each page's layout.
export function getPublicFilterFieldClasses(isDark = false) {
  return `public-input-typography block w-full rounded-xl border px-4 py-3 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-brand-link ${
    isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-brand-border bg-white text-brand-ink'
  }`;
}
