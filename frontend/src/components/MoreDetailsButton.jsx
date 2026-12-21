import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function MoreDetailsButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-w-[250px] items-center justify-center gap-2 rounded-xl border border-[#DC2626] bg-[#DC2626] px-9 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
    >
      <span>{label}</span>
      <ArrowDown aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}
