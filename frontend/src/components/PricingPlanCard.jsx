import { Check, Sparkles } from 'lucide-react';
import { isPlainClick, routePath } from '../routes';

const english = text => text;

export default function PricingPlanCard({
  plan, isDark, priceLabel, canSelect = true, onSelectPlan, onContactSales, translate = english,
}) {
  const isPop = plan.popular;

  return (
    <div
      className={`relative h-full rounded-2xl p-5 sm:p-6 flex flex-col transition-all duration-300 border ${
        isPop
          ? isDark
            ? 'bg-gradient-to-b from-[#111938] via-[#0d132c] to-[#0a0f24] border-blue-500/80 shadow-[0_8px_32px_rgba(59,130,246,0.25)] lg:-translate-y-1'
            : 'bg-white border-2 border-brand-link shadow-[0_10px_30px_rgba(37,99,235,0.18)] ring-2 ring-brand-link/10 lg:-translate-y-1'
          : isDark
            ? 'bg-[#0b1022]/85 border-slate-800/80 hover:border-slate-700 hover:shadow-lg'
            : 'bg-white border-brand-border shadow-sm hover:shadow-lg hover:border-brand-border'
      }`}
    >
      {/* Most Popular badge overlaps the Growth card border. */}
      {isPop && (
        <span className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-brand-link bg-brand-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
          <Sparkles className="h-3 w-3" />
          <span>{translate('Most popular', 'වඩාත් ජනප්‍රියයි', 'மிகவும் பிரபலமானது')}</span>
        </span>
      )}

      {/* Friendly icon and title */}
      <div className="mb-3 flex min-h-[92px] flex-col items-start text-left">
        <span className="mb-2 text-[36px] leading-none" role="img" aria-label={`${plan.displayName} plan`}>
          {plan.emoji}
        </span>
        <h3 className={`text-lg font-semibold tracking-tight ${
          isDark ? 'text-white' : 'text-brand-ink'
        }`}>
          {plan.displayName}
        </h3>
      </div>

      {/* Tagline */}
      <p className={`site-description mb-4 min-h-[40px] text-sm leading-5 ${
        isPop
          ? isDark ? 'text-slate-300' : 'text-brand-muted font-medium'
          : isDark ? 'text-slate-400' : 'text-brand-muted'
      }`}>
        {plan.tagline}
      </p>

      {/* Divider */}
      <div className={`border-t mb-4 ${
        isPop
          ? isDark ? 'border-white/10' : 'border-blue-100'
          : isDark ? 'border-slate-800' : 'border-slate-100'
      }`} />

      {/* Price */}
      <div className="mb-5">
        <span className={`text-2xl font-bold leading-tight tabular-nums xl:text-[28px] ${
          isPop
            ? isDark ? 'text-white' : 'text-brand-link'
            : isDark ? 'text-white' : 'text-brand-ink'
        }`}>
          {priceLabel}
        </span>
        <span className={`text-xs block mt-1 font-medium ${
          isPop
            ? isDark ? 'text-slate-400' : 'text-brand-link font-semibold'
            : isDark ? 'text-slate-400' : 'text-brand-muted'
        }`}>
          {plan.priceLKR === null
            ? translate('Pricing tailored to your needs', 'ඔබේ අවශ්‍යතා අනුව මිල', 'தேவைக்கேற்ப விலை')
            : translate('One-time payment', 'එක්වරක් පමණක් ගෙවීම', 'ஒரு முறை செலுத்துதல்')}
        </span>
      </div>

      {/* Features — flex-1 so button always stays at bottom */}
      <div className="mb-5 flex-1 space-y-2.5">
        {plan.features.map((feat, idx) => (
          <div key={idx} className="flex items-start gap-2.5 text-sm leading-5">
            <Check className={`w-4 h-4 shrink-0 mt-0.5 ${
              isPop
                ? isDark ? 'text-cyan-400' : 'text-brand-link font-bold'
                : isDark ? 'text-cyan-400' : 'text-brand-link'
            }`} />
            <span className={
              isPop
                ? isDark ? 'text-slate-200' : 'text-slate-800 font-medium'
                : isDark ? 'text-slate-300' : 'text-slate-700'
            }>
              {feat}
            </span>
          </div>
        ))}
      </div>

      {plan.priceLKR === null ? (
        <a
          href={routePath('contact')}
          onClick={(event) => {
            if (!onContactSales || !isPlainClick(event)) return;
            event.preventDefault();
            onContactSales();
          }}
          className="w-full rounded-full border border-brand-border bg-white py-2.5 text-center text-sm font-bold text-brand-link transition-colors hover:bg-brand-soft"
        >
          {translate('Contact sales', 'Sales Team එක අමතන්න', 'விற்பனைக் குழுவைத் தொடர்புகொள்ளவும்')}
        </a>
      ) : (
        <button
          type="button"
          disabled={!canSelect}
          onClick={() => onSelectPlan?.(plan)}
          className={`w-full rounded-full border py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
            isPop ? 'public-dark-action border-blue-700 bg-brand-primary text-white hover:bg-brand-link' : 'border-brand-border bg-white text-brand-link hover:bg-brand-soft'
          }`}
        >
          {translate(`Choose ${plan.displayName}`, `${plan.displayName} තෝරන්න`, `${plan.displayName} தேர்வு`)}
        </button>
      )}

    </div>
  );
}
