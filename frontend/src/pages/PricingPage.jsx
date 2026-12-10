import React, { useState } from 'react';
import { Check, Minus, Sparkles } from 'lucide-react';
import { isPlainClick, routePath } from '../routes';
import './PageHero.css';
import './ProductsPage.css';
import '../HeroTypography.css';
import '../components/OurProducts.css';
import HeroBadge from '../components/HeroBadge';

const fallbackUsdRate = 0.0033;

export default function PricingPage({ 
  products,
  product,
  onSelectProduct,
  onSelectPlan,
  onContactSales,
  currencyRates,
  theme = 'dark',
  lang = 'en'
}) {
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [priceCurrency, setPriceCurrency] = useState('LKR');
  const isDark = theme === 'dark';
  const translate = (en, si, ta) => lang === 'si' ? si : lang === 'ta' ? ta : en;
  const categories = [...new Set(products.map((item) => item.category).filter(Boolean))].sort();
  const availableProducts = category ? products.filter((item) => item.category === category) : products;
  const selectedProduct = availableProducts.find((item) => item.id === product?.id) || availableProducts[0];
  const filterField = `mt-2 block w-full rounded-xl border px-4 py-3 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-brand-link ${
    isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-brand-border bg-white text-brand-ink'
  }`;
  const basePrice = Number(selectedProduct?.priceLKR);
  const hasPrice = selectedProduct?.priceLKR != null && Number.isFinite(basePrice) && basePrice > 0;

  const usdRate = Number(currencyRates?.USD?.rate);
  const usdtRate = Number.isFinite(usdRate) && usdRate > 0 ? usdRate : fallbackUsdRate;
  const isUsdt = priceCurrency === 'USDT';
  const displayAmount = (amount) => isUsdt ? Number((amount * usdtRate).toFixed(2)) : amount;
  const formatPrice = (amount) => {
    const number = displayAmount(amount).toLocaleString(undefined, isUsdt
      ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      : undefined);
    return `${isUsdt ? '≈ ' : ''}${priceCurrency} ${number}`;
  };

  const changePriceCurrency = (nextCurrency) => {
    const factor = nextCurrency === 'USDT' ? usdtRate : 1 / usdtRate;
    const precision = nextCurrency === 'USDT' ? 100 : 1;
    const convert = (value, round) => value === '' ? '' : String(round(Number(value) * factor * precision) / precision);
    setMinPrice((value) => convert(value, Math.floor));
    setMaxPrice((value) => convert(value, Math.ceil));
    setPriceCurrency(nextCurrency);
  };

  const comparisons = [
    { label: translate('Core business modules', 'මූලික Business Modules', 'அடிப்படை வணிக தொகுதிகள்'), tier: 0 },
    { label: translate('Full source code', 'සම්පූර්ණ Source Code', 'முழு மூலக் குறியீடு'), tier: 0 },
    { label: translate('Lifetime license', 'ජීවිත කාලයටම බලපත්‍රය', 'வாழ்நாள் உரிமம்'), tier: 0 },
    { label: translate('User documentation', 'User Guides', 'பயனர் ஆவணங்கள்'), tier: 0 },
    { label: translate('Standard thermal POS printing', 'Thermal POS මුද්‍රණ සහාය', 'தெர்மல் POS ரசீது அச்சிடுதல்'), tier: 0 },
    { label: translate('Add-on modules', 'අතිරේක Modules', 'கூடுதல் தொகுதிகள்'), tier: 1 },
    { label: translate('Technical documentation', 'Technical Documentation', 'தொழில்நுட்ப ஆவணங்கள்'), tier: 1 },
    { label: translate('Multi-branch & warehouse sync', 'බහු ශාඛා සහ ගබඩා Sync', 'பல கிளை மற்றும் கிடங்கு ஒத்திசைவு'), tier: 1 },
    { label: translate('Cloud deployment setup', 'Cloud Deployment සැකසුම', 'கிளவுட் சர்வர் அமைப்பு'), tier: 1 },
    { label: translate('Advanced accounting & analytics', 'උසස් ගිණුම්කරණය සහ Analytics', 'மேம்பட்ட கணக்கியல் மற்றும் பகுப்பாய்வு'), tier: 2 },
    { label: translate('Custom module configuration', 'Custom Module සැකසුම්', 'தனிப்பயன் தொகுதி உள்ளமைவு'), tier: 2 },
    { label: translate('Staff training workshops', 'කාර්ය මණ්ඩල පුහුණු වැඩමුළු', 'ஊழியர் பயிற்சி பட்டறைகள்'), tier: 2 },
    { label: translate('Tailored rollout plan', 'ඔබට ගැළපෙන Rollout Plan', 'தனிப்பயன் செயல்படுத்தல் திட்டம்'), tier: 3 },
  ];
  const plans = [
    {
      id: 'starter', name: 'STARTER', displayName: 'Starter', emoji: '🌱',
      tagline: translate('For one location', 'එක් ශාඛාවකට', 'ஒரு இடத்திற்கு'),
      priceLKR: basePrice,
    },
    {
      id: 'growth', name: 'GROWTH', displayName: 'Growth', emoji: '🚀',
      tagline: translate('For growing businesses', 'වර්ධනය වන ව්‍යාපාර සඳහා', 'வளரும் வணிகங்களுக்கு'),
      priceLKR: basePrice + 45_000,
      popular: true,
      support: translate('90 days dedicated support', 'දින 90ක විශේෂිත සහාය', '90 நாட்கள் பிரத்யேக ஆதரவு'),
    },
    {
      id: 'pro', name: 'PRO', displayName: 'Pro', emoji: '💎',
      tagline: translate('For larger teams', 'විශාල කණ්ඩායම් සඳහා', 'பெரிய அணிகளுக்கு'),
      priceLKR: basePrice + 75_000,
      support: translate('180 days priority support', 'දින 180ක ප්‍රමුඛතා සහාය', '180 நாட்கள் முன்னுரிமை ஆதரவு'),
    },
    {
      id: 'enterprise', name: 'ENTERPRISE', displayName: 'Enterprise', emoji: '🏢',
      tagline: translate('For complex deployments', 'සංකීර්ණ Deployments සඳහා', 'சிக்கலான செயல்படுத்தல்களுக்கு'),
      priceLKR: null,
      support: translate('Agreed in quote', 'Quote එක අනුව', 'விலை மதிப்பீட்டின்படி'),
    },
  ].map((plan, tier, allPlans) => ({
    ...plan,
    tier,
    features: [
      ...(tier === 3 ? [translate('Pro features', 'Pro පැකේජයේ Features', 'Pro திட்ட அம்சங்கள்')] : tier > 0 ? [translate(
        `Everything in ${allPlans[tier - 1].displayName}`,
        `${allPlans[tier - 1].displayName} පැකේජයේ සියල්ල`,
        `${allPlans[tier - 1].displayName} திட்டத்தின் அனைத்தும்`,
      )] : []),
      ...comparisons.filter((row) => row.tier === tier).map((row) => row.label),
      ...(plan.support ? [plan.support] : []),
    ],
  }));

  const customPrice = translate('Custom quote', 'Custom Quote', 'தனிப்பயன் விலை மதிப்பீடு');
  const unavailablePrice = translate('Price unavailable', 'මිල ලබා ගත නොහැක', 'விலை கிடைக்கவில்லை');
  const planPrice = (plan) => plan.priceLKR === null ? customPrice : hasPrice ? formatPrice(plan.priceLKR) : unavailablePrice;
  const compareTitle = translate('Compare plans', 'Plans සසඳන්න', 'திட்டங்களை ஒப்பிடுக');

  const hasPriceFilter = minPrice !== '' || maxPrice !== '';
  const lowerLimit = minPrice === '' ? 0 : Number(minPrice);
  const upperLimit = maxPrice === '' ? Infinity : Number(maxPrice);
  const invalidRange = lowerLimit < 0 || upperLimit < lowerLimit;
  const visiblePlans = hasPriceFilter
    ? plans.filter((plan) => {
      if (plan.priceLKR === null) return false;
      const amount = displayAmount(plan.priceLKR);
      return !invalidRange && hasPrice && amount >= lowerLimit && amount <= upperLimit;
    })
    : plans;
  const resetFilters = () => {
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
  };
  const gridColumns = visiblePlans.length === 1 ? 'max-w-md'
    : visiblePlans.length === 2 ? 'max-w-4xl md:grid-cols-2'
    : visiblePlans.length === 3 ? 'max-w-6xl md:grid-cols-2 lg:grid-cols-3'
    : 'max-w-6xl sm:grid-cols-2 lg:grid-cols-4';

  return (
    <>
      <section className="software-products-hero page-hero-dark" aria-labelledby="pricing-hero-title">
        <div className="software-products-hero-inner">
          <HeroBadge icon={Sparkles}>{translate('Pricing Plans', 'මිල සැලසුම්', 'விலைத் திட்டங்கள்')}</HeroBadge>
          <h1 id="pricing-hero-title" className="hero-typography-title">
          {lang === 'si'
            ? <>සරල Pricing සහ <span className="page-hero-accent">පැහැදිලි මිල ගණන්</span></>
            : lang === 'ta'
              ? 'எளிய மற்றும் வெளிப்படையான விலை'
              : <> <span>Simple &amp;</span>{' '}<span className="page-hero-accent">Transparent Pricing</span></>}
          </h1>
          <p className="hero-typography-copy">
          {lang === 'si' 
            ? 'එක් වරක් ගෙවන්න. Full Source Code එකේ 100% අයිතිය ඔබටයි. මාසික ගාස්තු නැහැ.'
            : lang === 'ta' 
            ? 'ஒரு முறை வாங்குதல். 100% மூலக் குறியீடு உரிமை. மாதாந்திர கட்டணங்கள் இல்லை.' 
            : 'One-time purchase. 100% full source code ownership. No recurring monthly fees.'}
          </p>
        </div>
      </section>

      <div className={`w-full pt-8 pb-28 px-6 sm:px-10 lg:px-16 xl:px-20 ${isDark ? '' : 'bg-brand-soft'}`}>
        <div className="max-w-6xl mx-auto mb-8">
          <div className="mt-6 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(7rem,0.65fr)]">
          <label className="min-w-0 text-[15px] font-semibold">
            {translate('Category', 'කාණ්ඩය', 'வகை')}
            <select value={category} onChange={(event) => {
              const nextCategory = event.target.value;
              setCategory(nextCategory);
              if (nextCategory && selectedProduct?.category !== nextCategory) {
                onSelectProduct(products.find((item) => item.category === nextCategory));
              }
            }} className={filterField} disabled={categories.length === 0}>
              <option value="">{translate('All categories', 'සියලු කාණ්ඩ', 'அனைத்து வகைகள்')}</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="min-w-0 text-[15px] font-semibold">
            {translate('Select product', 'Product එක තෝරන්න', 'தயாரிப்பைத் தேர்ந்தெடுக்கவும்')}
            <select
              value={selectedProduct?.id || ''}
              onChange={(event) => onSelectProduct(availableProducts.find((item) => item.id === event.target.value))}
              disabled={availableProducts.length === 0}
              className={filterField}
            >
              {availableProducts.length === 0 && (
                <option value="">{translate('No products available', 'නිෂ්පාදන නොමැත', 'தயாரிப்புகள் இல்லை')}</option>
              )}
              {availableProducts.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label className="min-w-0 text-[15px] font-semibold">
            {translate('Min plan price', 'අවම Plan මිල', 'குறைந்தபட்சத் திட்ட விலை')} ({priceCurrency})
            <input
              type="number"
              min="0"
              step={isUsdt ? '0.01' : '1'}
              inputMode={isUsdt ? 'decimal' : 'numeric'}
              placeholder="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              aria-invalid={invalidRange || undefined}
              className={filterField}
            />
          </label>
          <label className="min-w-0 text-[15px] font-semibold">
            {translate('Max plan price', 'උපරිම Plan මිල', 'அதிகபட்சத் திட்ட விலை')} ({priceCurrency})
            <input
              type="number"
              min="0"
              step={isUsdt ? '0.01' : '1'}
              inputMode={isUsdt ? 'decimal' : 'numeric'}
              placeholder={translate('Any price', 'ඕනෑම මිලක්', 'எந்த விலையும்')}
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              aria-invalid={invalidRange || undefined}
              className={filterField}
            />
          </label>
          <label className="min-w-0 text-[15px] font-semibold">
            {translate('Currency', 'Currency එක', 'நாணயம்')}
            <select value={priceCurrency} onChange={(event) => changePriceCurrency(event.target.value)} className={filterField}>
              <option value="LKR">LKR</option>
              <option value="USDT">USDT</option>
            </select>
          </label>
        </div>
        {isUsdt && (
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            {translate(
              'USDT prices are estimates based on the LKR to USD rate. Checkout uses LKR.',
              'USDT මිල LKR සිට USD rate එක අනුව ඇස්තමේන්තු කර ඇත. Checkout එක LKR වලින් සිදු වේ.',
              'USDT விலைகள் LKR முதல் USD வரையிலான மாற்று விகிதத்தின் மதிப்பீடுகள். செக்அவுட் LKR இல் நடைபெறும்.',
            )}
          </p>
        )}
        {(category || hasPriceFilter) && (
          <button type="button" onClick={resetFilters} className="mt-3 text-sm font-medium text-[var(--brand-link)] hover:underline">
            {translate('Reset filters', 'Filters Reset කරන්න', 'வடிகட்டிகளை மீட்டமைக்கவும்')}
          </button>
        )}
      </div>

      <div className="mx-auto max-w-6xl text-right">
        <a href="#compare-plans" className="text-sm font-semibold text-[var(--brand-link)] underline-offset-4 hover:underline">
          {compareTitle}
        </a>
      </div>

      {/* Pricing Cards Grid */}
      {visiblePlans.length === 0 && (
        <p role="status" className="mx-auto mt-12 max-w-xl text-center text-[var(--text-muted)]">
          {invalidRange
            ? translate('Enter a valid price range. The minimum must be at least zero and no higher than the maximum.',
              'වලංගු මිල පරාසයක් ඇතුළත් කරන්න. අවම මිල බිංදුවට අඩු හෝ උපරිම මිලට වැඩි විය නොහැක.',
              'சரியான விலை வரம்பை உள்ளிடவும். குறைந்தபட்ச விலை பூஜ்ஜியத்திற்குக் குறைவாகவோ அதிகபட்ச விலையை விட அதிகமாகவோ இருக்கக்கூடாது.')
            : translate('No plans match this price range. Adjust or reset the filters to see more plans.',
              'මෙම මිල පරාසයට ගැළපෙන පැකේජ නොමැත. පෙරහන් වෙනස් කරන්න හෝ යළි සකසන්න.',
              'இந்த விலை வரம்பில் திட்டங்கள் இல்லை. வடிகட்டிகளை மாற்றவும் அல்லது மீட்டமைக்கவும்.')}
        </p>
      )}
      <div className={`mx-auto mt-10 grid grid-cols-1 items-stretch gap-5 sm:gap-6 ${gridColumns}`}>
        {visiblePlans.map((plan) => {
          const isPop = plan.popular;
          return (
            <div
              key={plan.id}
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
              <p className={`mb-4 min-h-[40px] text-sm leading-5 ${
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
                  {planPrice(plan)}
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
                  disabled={!hasPrice}
                  onClick={() => onSelectPlan(plan, selectedProduct)}
                  className={`w-full rounded-full border py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    isPop ? 'border-blue-700 bg-brand-primary text-white hover:bg-brand-link' : 'border-brand-border bg-white text-brand-link hover:bg-brand-soft'
                  }`}
                >
                  {translate(`Choose ${plan.displayName}`, `${plan.displayName} තෝරන්න`, `${plan.displayName} தேர்வு`)}
                </button>
              )}

            </div>
          );
        })}
      </div>

      <section id="compare-plans" aria-labelledby="compare-plans-title" className="mx-auto mt-16 max-w-6xl scroll-mt-6">
        <div className="our-products-intro text-[#14243c] mb-6">
          <span className="reference-label">{translate('Plan Comparison', 'සැලසුම් සංසන්දනය', 'திட்ட ஒப்பீடு')}</span>
          <h2 id="compare-plans-title" tabIndex={-1}>
            {lang === 'si'
              ? <>සැලසුම් <span>සසඳන්න</span></>
              : lang === 'ta'
                ? <>திட்டங்களை <span>ஒப்பிடுக</span></>
                : <>Compare <span>Plans</span></>}
          </h2>
          <span className="our-products-underline" aria-hidden="true" />
          <p>{translate(
            'Compare features and find the right plan for your business.',
            'විශේෂාංග සසඳා ඔබේ ව්‍යාපාරයට ගැළපෙන සැලසුම සොයාගන්න.',
            'அம்சங்களை ஒப்பிட்டு உங்கள் வணிகத்திற்கான சரியான திட்டத்தைத் தேர்ந்தெடுக்கவும்.',
          )}</p>
        </div>
        {hasPriceFilter && (
          <p className="mb-3 text-sm text-[var(--text-muted)]">
            {translate('The comparison includes all four plans, regardless of the price filters.', 'මිල පෙරහන් තිබුණත් Plans හතරම මෙහි සසඳන්න පුළුවන්.', 'விலை வடிகட்டிகள் இருந்தாலும் நான்கு திட்டங்களும் ஒப்பிடப்படும்.')}
          </p>
        )}
        <div role="region" aria-labelledby="compare-plans-title" tabIndex={0} className="overflow-x-auto rounded-2xl border border-brand-border bg-white text-brand-ink shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600">
          <table className="w-full min-w-[42rem] text-sm">
            <thead className="bg-brand-soft">
              <tr>
                <th scope="col" className="p-4 text-left">{translate('Feature', 'Feature එක', 'அம்சம்')}</th>
                {plans.map((plan) => (
                  <th key={plan.id} scope="col" className={`px-3 py-4 text-center ${plan.popular ? 'text-brand-link' : ''}`}>{plan.displayName}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <th scope="row" className="p-4 text-left font-medium">{translate('Price', 'මිල', 'விலை')}</th>
                {plans.map((plan) => <td key={plan.id} className="whitespace-nowrap px-3 py-4 text-center font-semibold">{planPrice(plan)}</td>)}
              </tr>
              {comparisons.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="p-4 text-left font-medium">{row.label}</th>
                  {plans.map((plan) => {
                    const included = plan.tier >= row.tier;
                    const Icon = included ? Check : Minus;
                    return (
                      <td key={plan.id} className="px-3 py-4 text-center">
                        <Icon aria-hidden="true" className={`mx-auto h-4 w-4 ${included ? 'text-brand-link' : 'text-slate-400'}`} />
                        <span className="sr-only">{included ? translate('Included', 'ඇතුළත්', 'சேர்க்கப்பட்டுள்ளது') : translate('Not included', 'ඇතුළත් නැහැ', 'சேர்க்கப்படவில்லை')}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-brand-tint">
                <th scope="row" className="p-4 text-left font-medium">{translate('Support', 'සහාය', 'ஆதரவு')}</th>
                {plans.map((plan) => <td key={plan.id} className="px-3 py-4 text-center font-semibold">{plan.support || translate('Not specified', 'සඳහන් කර නැහැ', 'குறிப்பிடப்படவில்லை')}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
    </>
  );
}
