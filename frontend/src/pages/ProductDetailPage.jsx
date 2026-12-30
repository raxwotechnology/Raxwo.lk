import React, { useState } from 'react';
import ProductModulePreview from '../components/ProductModulePreview';
import MoreDetailsButton from '../components/MoreDetailsButton';
import { getDefaultProductModules, getProductAdvantages } from '../data/productDetailDefaults';
import { getLocalizedProduct, localizeProductModules } from '../data/productDetailTranslations';
import { getTranslation } from '../i18n/translations';
import { isPlainClick } from '../routes';
import { ArrowRight, Check, CheckCircle2, Monitor, PackageCheck, Smartphone, Star, Tablet, Wrench } from 'lucide-react';
import './PageHero.css';
import '../HeroTypography.css';
import '../components/OurProducts.css';
import HeroBadge from '../components/HeroBadge';
import './ProductDetailPage.css';

function splitModuleTitle(title) {
  const separator = /\s+(?:&|and|සහ)\s+/i;
  const match = separator.exec(title);
  if (match) {
    return [title.slice(0, match.index).trim(), title.slice(match.index).trim()];
  }

  const words = title.trim().split(/\s+/);
  const midpoint = Math.ceil(words.length / 2);
  return [words.slice(0, midpoint).join(' '), words.slice(midpoint).join(' ')];
}

function ModuleHeading({ title }) {
  const [primary, accent] = splitModuleTitle(title);
  return <>{primary}{accent && <> <span className="reference-accent inline">{accent}</span></>}</>;
}

export default function ProductDetailPage({
  product,
  onBackToHome,
  onBackToProducts,
  onChoosePackage,
  onRequestCustomize,
  onOpenSandbox,
  currency = 'LKR',
  currencyRates,
  theme = 'dark',
  lang = 'en',
  previewSection,
  previewModule,
}) {
  const isDark = theme === 'dark';
  const [previewMode, setPreviewMode] = useState('pc');
  const details = product?.detailPage ?? {};
  const t = key => details.copy?.[key] || getTranslation(lang, key);
  const preview = Boolean(previewSection);
  const walkthroughId = `product-walkthrough-${preview ? 'preview-' : ''}${product?.id || 'default'}`;
  const scrollToWalkthrough = () => document.getElementById(walkthroughId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const handleBack = () => {
    if (onBackToProducts) {
      onBackToProducts();
    } else {
      window.location.assign('/software-products');
    }
  };

  // Fallback product if none selected
  const sourceProduct = product || {
    id: "dineflow",
    name: "DineFlow",
    subtitle: "Restaurant & Cafe ERP",
    category: "Hospitality",
    badge: "Hospitality",
    tagline: "Table management, Kitchen Display (KDS), split bills & food costings.",
    fullDescription: "Floor table plan live ordering screen, kitchen order tickets (KOT), recipe ingredient deductions, and courier orders consolidation.",
    priceLKR: 72000,
    priceUSD: 240,
    rating: 4.9,
    reviewsCount: 95,
    audience: [
      "Fine dining & family restaurants",
      "Cafes & bakeries",
      "Pubs, restobars & food trucks"
    ],
    features: [
      "Visual floor table plan & seat ordering",
      "Kitchen Display System (KDS) & kitchen printers",
      "Recipe & raw ingredient inventory depletion",
      "Delivery aggregator consolidated billing"
    ]
  };
  const localizedProduct = getLocalizedProduct(sourceProduct, lang);
  const p = { ...localizedProduct, ...details.overview };

  const formatPrice = (lkrAmount) => {
    if (!currencyRates || !currencyRates[currency]) {
      return `LKR ${Number(lkrAmount).toLocaleString()}`;
    }
    const rateInfo = currencyRates[currency];
    const converted = Math.round(lkrAmount * rateInfo.rate);
    return `${rateInfo.symbol} ${converted.toLocaleString()}`;
  };

  const currentModules = details.modules ?? localizeProductModules(p, getDefaultProductModules(sourceProduct), lang);
  const advantages = details.advantages ?? (p.advantages?.length ? p.advantages : getProductAdvantages(p));
  const visible = section => (!previewSection || previewSection === section) && details.visibility?.[section] !== false;
  const visibleModules = previewModule === undefined ? currentModules : currentModules.slice(previewModule, previewModule + 1);

  return (
    <div className={`product-detail-page w-full ${preview ? 'px-3 py-4' : 'pb-32 px-4 sm:px-8 lg:px-16 xl:px-20'} transition-colors duration-300 ${
      isDark ? 'bg-[#070a16] text-white' : 'bg-[#f8fafc] text-brand-ink'
    }`}>
      {!preview && !visible('overview') && <h1 className="sr-only">{p.name}</h1>}

      {visible('overview') && <>
        {/* 1. Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-400 mb-8 max-w-7xl mx-auto">
          <a
            href={preview ? undefined : "/"}
            onClick={(event) => { if (isPlainClick(event) && onBackToHome) { event.preventDefault(); onBackToHome(); } }}
            className={`cursor-pointer transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-brand-link'}`}
          >
            {t('home')}
          </a>
          <span>/</span>
          <a
            href={preview ? undefined : "/software-products"}
            onClick={(event) => { if (isPlainClick(event) && onBackToProducts) { event.preventDefault(); handleBack(); } }}
            className={`cursor-pointer transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-brand-link'}`}
          >
            {t('productBreadcrumb')}
          </a>
          <span>/</span>
          <span className={isDark ? 'text-white font-medium' : 'text-brand-ink font-medium'}>
            {p.name}
          </span>
        </nav>

        {/* 2. Top Product Header Showcase Card */}
        <div className="product-detail-hero product-overview-card max-w-7xl mx-auto rounded-3xl p-6 sm:p-10 border mb-20 transition-all">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">

            <div className="product-overview-copy max-w-3xl hero-typography-light">
              {/* Category Badge & Tech Tag */}
              <div className="product-overview-badges flex flex-wrap items-center gap-2.5 mb-4">
                <HeroBadge icon={PackageCheck}>{p.badge || p.category}</HeroBadge>
                <span className="product-license-badge text-[11px] font-semibold">
                  {t('productLicense')}
                </span>
              </div>

              {/* Title & Tagline */}
              <h1 className="page-hero-title hero-typography-title">
                {p.name} <span className="page-hero-accent hero-typography-accent">{p.subtitle ? `– ${p.subtitle}` : ''}</span>
              </h1>

              <p className="page-hero-copy hero-typography-copy mt-3">
                {p.fullDescription || p.tagline}
              </p>

              {details.heroImage && <img src={details.heroImage} alt={details.heroImageAlt || p.name}
                className="mt-5 max-h-72 w-full rounded-xl object-contain" />}

              {/* Star Rating & Highlights */}
              <div className="product-overview-highlights flex flex-wrap items-center gap-6 mt-6 text-xs sm:text-sm">
                {p.reviewsCount !== 0 && (
                  <div className="flex items-center text-amber-400 gap-1 font-bold">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="text-brand-ink">{p.rating ?? 4.9}</span>
                    <span className="text-brand-muted">({p.reviewsCount ?? 84}+ {t('productVerifiedDeployments')})</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 font-semibold text-emerald-600">
                  <Check className="w-4 h-4" />
                  <span>{t('productNoMonthlyFees')}</span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold text-brand-link">
                  <Check className="w-4 h-4" />
                  <span>{t('productVatReady')}</span>
                </div>
              </div>
            </div>

            {/* Pricing & CTA Panel */}
            <div className="product-overview-pricing p-6 sm:p-7 rounded-2xl border flex flex-col justify-between shrink-0 min-w-[280px]">
              <div>
                <span className="product-overview-investment text-[11px] font-bold uppercase tracking-wider block">
                  {t('productInvestment')}
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xl sm:text-2xl font-semibold tabular-nums text-brand-ink">
                    {formatPrice(p.priceLKR)}
                  </span>
                </div>
                <span className="text-xs block mt-1 text-brand-muted">
                  {t('productCodeIncluded')}
                </span>
              </div>

              <div className="space-y-2.5 mt-6">
                <button
                  onClick={() => onChoosePackage?.(localizedProduct)}
                  className="public-dark-action w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-brand-primary hover:bg-brand-link shadow-lg shadow-brand-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>{t('productChoosePackage')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onRequestCustomize?.(localizedProduct)}
                  className="w-full py-3 px-5 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer border bg-white text-brand-ink border-brand-link hover:bg-brand-soft"
                >
                  <Wrench className="w-3.5 h-3.5 text-brand-link" />
                  <span>{t('productRequestCustomization')}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </>}

      {visible('advantages') && <>
        {/* 2.5 "Our Advantages" Section (Exact match to User Reference Picture 1) */}
        <div className={`max-w-7xl mx-auto rounded-3xl p-8 sm:p-12 border mb-20 transition-all ${
          isDark
            ? 'bg-black border-slate-800/90 shadow-2xl'
            : 'bg-[#060814] text-white border-slate-900 shadow-2xl'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Column: Pill Badge & Two-tone Title */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold px-4 py-1.5 rounded-full bg-white text-black inline-block mb-4 shadow-sm">
                {t('productAdvantages')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                {t('productWhyChoose')}
                <span className="text-brand-accent block mt-1.5">
                  {details.copy?.advantagesAccent || `${p.name}${/erp|pos/i.test(p.name) ? '' : ' ERP'}?`}
                </span>
              </h2>
            </div>

            {/* Right Column: 5 Advantages with Cyan/Blue CheckCircle2 Icons */}
            <div className="lg:col-span-7 space-y-4">
              {advantages.map((adv, aIdx) => (
                <div key={aIdx} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
                    {adv}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </>}

      {visible('walkthrough') && <>
        <div className="product-more-details-cta flex justify-center mb-12 sm:mb-16">
          <MoreDetailsButton label={t('productMoreDetails')} onClick={scrollToWalkthrough} />
        </div>
      </>}

      {visible('walkthrough') && <>
        {/* 3. Section Divider with Header */}
        <div id={walkthroughId} className="product-walkthrough-section our-products-intro text-[#14243c] max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="reference-label">{t('productWalkthroughBadge')}</span>
          <h2>
            {t('productWalkthroughTitle')} {p.name} <span>{t('productWalkthroughTitleAccent')}</span>
          </h2>
          <span className="our-products-underline" aria-hidden="true" />
          <p className="product-walkthrough-description max-w-xl mx-auto">
            {t('productWalkthroughDescription')}
          </p>
          <div
            role="group"
            aria-label={t('productPreviewDevice')}
            className={`mt-6 inline-flex max-w-full flex-wrap justify-center gap-1 rounded-xl border p-1 shadow-sm ${isDark ? 'border-slate-700 bg-slate-900' : 'border-brand-border bg-white'}`}
          >
            {[
              { mode: 'pc', label: 'PC', Icon: Monitor },
              { mode: 'tablet', label: 'Tablet', Icon: Tablet },
              { mode: 'mobile', label: 'Mobile', Icon: Smartphone },
            ].map(({ mode, label, Icon }) => (
              <button
                key={mode}
                type="button"
                aria-pressed={previewMode === mode}
                onClick={() => setPreviewMode(mode)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-link sm:px-4 ${
                  previewMode === mode
                    ? 'bg-brand-accent text-brand-ink'
                    : isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Alternating Feature Modules (Exact Match to User Images 1, 2, 3, 4) */}
        <div className="max-w-7xl mx-auto space-y-24 sm:space-y-32">
          {visibleModules.map((mod, index) => {
            // Even index (0, 2): Text on Left, Browser Mockup on Right
            // Odd index (1, 3): Browser Mockup on Left, Text on Right
            const isReverse = index % 2 !== 0;

            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                  isReverse ? 'lg:flex-row-reverse' : ''
                }`}
              >

                {/* Text Column (5 Cols) */}
                <div className={`lg:col-span-5 flex flex-col items-start text-left ${
                  isReverse ? 'lg:order-2' : 'lg:order-1'
                }`}>
                  {/* Module Pill Badge (Exact match to Picture 1 "Our Advantages" pill style) */}
                  <span className={`product-module-badge text-[11px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full mb-3.5 inline-flex items-center gap-2 shadow-sm ${
                    isDark ? 'bg-white text-brand-ink' : 'bg-slate-900 text-white'
                  }`}>
                    <span aria-hidden="true" className="text-sm leading-none">{mod.emoji}</span>
                    {mod.moduleNumber}
                  </span>

                  {/* Main Module Title */}
                  <h3 className={`product-module-title text-2xl sm:text-2xl lg:text-2xl font-semibold tracking-tight leading-[1.2] mb-4 ${
                    isDark ? 'text-white' : 'text-brand-ink'
                  }`}>
                    <ModuleHeading title={mod.title} />
                  </h3>

                  {/* Paragraph Description */}
                  {mod.description && <p className={`product-detail-module-description text-sm sm:text-base leading-relaxed mb-6 ${
                    isDark ? 'text-slate-300' : 'text-brand-muted'
                  }`}>
                    {mod.description}
                  </p>}

                  {/* Bullets with Circular Checkmark Icons (Exact match to Picture 1) */}
                  <div className="space-y-3.5 w-full">
                    {mod.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm leading-relaxed">
                          <strong className={`font-bold mr-1.5 ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                            {b.label}{b.text ? ':' : ''}
                          </strong>
                          <span className={isDark ? 'text-slate-300' : 'text-brand-muted'}>
                            {b.text}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Module preview */}
                <div className={`lg:col-span-7 w-full min-w-0 ${
                  isReverse ? 'lg:order-1' : 'lg:order-2'
                }`}>
                  <ProductModulePreview
                    productName={p.name}
                    module={mod}
                    mode={previewMode}
                    lang={lang}
                    copy={details.copy}
                  />
                </div>

              </div>
            );
          })}
        </div>
      </>}

      {!preview && visible('walkthrough') && <>
        <div className="product-more-details-cta flex justify-center mt-8 sm:mt-10">
          <MoreDetailsButton label={t('productMoreDetails')} onClick={scrollToWalkthrough} />
        </div>
      </>}

      {visible('cta') && <>
        {/* 5. Bottom Action CTA matching store palette */}
        <div className={`max-w-5xl mx-auto mt-8 sm:mt-10 p-8 sm:p-12 rounded-3xl border text-center transition-all ${
          isDark
            ? 'bg-gradient-to-b from-[#0c1228] to-[#070a16] border-slate-800 shadow-2xl'
            : 'bg-white border-brand-border shadow-xl'
        }`}>
          <div className="product-overview-cta our-products-intro text-[#14243c] mb-8">
            <span className="reference-label">{t('productCtaBadge')}</span>
            <h2>
              {t('productCtaTitle')} {p.name} <span>{t('productCtaTitleAccent')}</span>
            </h2>
            <span className="our-products-underline" aria-hidden="true" />
            <p className="product-overview-cta-copy max-w-xl mx-auto">
              {t('productCtaDescription')}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onChoosePackage?.(localizedProduct)}
              className="public-dark-action px-8 py-4 rounded-2xl font-bold text-sm text-white bg-brand-primary hover:bg-brand-link shadow-lg shadow-brand-primary/30 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
            >
              <span>{t('productChooseYourPackage')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onRequestCustomize?.(localizedProduct)}
              className={`px-7 py-4 rounded-2xl font-bold text-sm cursor-pointer transition-all hover:scale-105 active:scale-95 border ${
                isDark
                  ? 'public-dark-action bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800'
                  : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
              }`}
            >
              {t('productRequestCustomChanges')}
            </button>
          </div>
        </div>
      </>}

    </div>
  );
}
