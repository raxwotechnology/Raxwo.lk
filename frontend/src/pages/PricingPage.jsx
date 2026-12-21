import React, { useState } from 'react';
import { Check, Minus, Sparkles } from 'lucide-react';
import './PageHero.css';
import './ProductsPage.css';
import '../HeroTypography.css';
import '../components/OurProducts.css';
import usePublishedEntries from '../hooks/usePublishedEntries';
import PricingPlanCard from '../components/PricingPlanCard';
import HeroBadge from '../components/HeroBadge';
import MoreDetailsButton from '../components/MoreDetailsButton';
import { getTranslation } from '../i18n/translations';

const fallbackUsdRate = 0.0033;

export default function PricingPage({ 
  products,
  product,
  onSelectProduct,
  onViewProduct,
  onSelectPlan,
  onContactSales,
  currencyRates,
  theme = 'dark',
  lang = 'en'
}) {
  const publishedPlans = usePublishedEntries('/api/pricing-plans');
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
  const defaultPlans = [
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

  const plans = [
    ...defaultPlans,
    ...publishedPlans.map(plan => ({
      ...plan,
      features: plan.support ? [...new Set([...plan.features, plan.support])] : plan.features,
    })),
  ];
  const customFeatures = [...new Set(publishedPlans.flatMap(plan => plan.features))];
  const comparisonRows = [...comparisons, ...customFeatures
    .filter(label => !comparisons.some(row => row.label === label))
    .map(label => ({ label, tier: Infinity }))];
  const hasPlanPrice = plan => plan.published ? Boolean(selectedProduct) : hasPrice;

  const customPrice = translate('Custom quote', 'Custom Quote', 'தனிப்பயன் விலை மதிப்பீடு');
  const unavailablePrice = translate('Price unavailable', 'මිල ලබා ගත නොහැක', 'விலை கிடைக்கவில்லை');
  const planPrice = (plan) => plan.priceLKR === null ? customPrice : hasPlanPrice(plan) ? formatPrice(plan.priceLKR) : unavailablePrice;
  const compareTitle = translate('Compare plans', 'Plans සසඳන්න', 'திட்டங்களை ஒப்பிடுக');

  const hasPriceFilter = minPrice !== '' || maxPrice !== '';
  const lowerLimit = minPrice === '' ? 0 : Number(minPrice);
  const upperLimit = maxPrice === '' ? Infinity : Number(maxPrice);
  const invalidRange = lowerLimit < 0 || upperLimit < lowerLimit;
  const visiblePlans = hasPriceFilter
    ? plans.filter((plan) => {
      if (plan.priceLKR === null) return false;
      const amount = displayAmount(plan.priceLKR);
      return !invalidRange && hasPlanPrice(plan) && amount >= lowerLimit && amount <= upperLimit;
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
              ? <>සරල Pricing සහ <span className="page-hero-accent hero-typography-accent">පැහැදිලි මිල ගණන්</span></>
            : lang === 'ta'
              ? 'எளிய மற்றும் வெளிப்படையான விலை'
              : <> <span>Simple &amp;</span>{' '}<span className="page-hero-accent hero-typography-accent">Transparent Pricing</span></>}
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

      <div className={`w-full pt-8 px-6 sm:px-10 lg:px-16 xl:px-20 ${selectedProduct ? 'pb-7' : 'pb-28'} ${isDark ? '' : 'bg-brand-soft'}`}>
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
        {visiblePlans.map(plan => (
          <PricingPlanCard
            key={plan.id}
            plan={plan}
            isDark={isDark}
            priceLabel={planPrice(plan)}
            canSelect={hasPlanPrice(plan)}
            onSelectPlan={plan => onSelectPlan(plan, selectedProduct)}
            onContactSales={onContactSales}
            translate={translate}
          />
        ))}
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
            {translate('The comparison includes all plans, regardless of the price filters.', 'මිල පෙරහන් තිබුණත් සියලු Plans මෙහි සසඳන්න පුළුවන්.', 'விலை வடிகட்டிகள் இருந்தாலும் அனைத்துத் திட்டங்களும் ஒப்பிடப்படும்.')}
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
              {comparisonRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="p-4 text-left font-medium">{row.label}</th>
                  {plans.map((plan) => {
                    const included = plan.published ? plan.features.includes(row.label) : plan.tier >= row.tier;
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

      {selectedProduct && (
        <div className="mt-7 flex justify-center">
          <MoreDetailsButton
            label={getTranslation(lang, 'productMoreDetails')}
            onClick={() => onViewProduct(selectedProduct.id)}
          />
        </div>
      )}

    </div>
    </>
  );
}
