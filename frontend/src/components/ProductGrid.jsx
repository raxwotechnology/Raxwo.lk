import React, { useState } from 'react';
import { ArrowRight, Check, Layers, Zap } from 'lucide-react';
import { defaultProductImages } from '../data/productImages';
import { getLocalizedProduct } from '../data/productDetailTranslations';
import { getTranslation } from '../i18n/translations';
import { isPlainClick, productPath } from '../routes';

export default function ProductGrid({
  products, onSelectProduct, onOpenSandbox, onOpenCompare, theme, lang,
  className, fallbackImages = {}, reveal = false, compact = false
}) {
  const [compareList, setCompareList] = useState([]);
  const isDark = theme === 'dark';
  const t = (key) => getTranslation(lang, key);

  // Format price
  const formatPrice = (lkrAmount) => {
    return `LKR ${Number(lkrAmount).toLocaleString()}`;
  };

  // Toggle comparison item
  const toggleCompare = (product) => {
    if (compareList.some(p => p.id === product.id)) {
      setCompareList(compareList.filter(p => p.id !== product.id));
    } else {
      if (compareList.length >= 3) {
        alert(t('productCompareLimit'));
        return;
      }
      setCompareList([...compareList, product]);
    }
  };

  return (
    <>
      {/* Products Grid with Beautiful Product Images & Crisp Contrast */}
      <div className={className}>
        {products.map((product, index) => {
          const { badge, category, subtitle, tagline, features } = getLocalizedProduct(product, lang);
          const isComparing = compareList.some(p => p.id === product.id);
          const productImage = product.image || fallbackImages[product.id] || defaultProductImages[product.id] || defaultProductImages.mobixa;

          return (
            <div
              key={product.id}
              style={reveal ? { '--reveal-delay': `${(index % 2) * 100}ms` } : undefined}
              className={`product-card ${reveal ? 'reveal-on-scroll ' : ''}min-w-0 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 border relative group overflow-hidden ${
                isDark
                  ? 'bg-[#0d1228]/90 border-slate-800 hover:border-blue-500/60 shadow-xl shadow-black/40 hover:shadow-cyan-500/10'
                  : 'bg-white border-brand-border shadow-md hover:shadow-2xl hover:border-blue-300'
              }`}
            >
              <div>

                {/* 1. Beautiful Product Preview Image Banner with Overlays */}
                <div className={`relative w-full overflow-hidden bg-slate-950 ${compact ? 'h-36 sm:h-40' : 'h-44 sm:h-48'}`}>
                  <img
                    src={productImage}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== defaultProductImages.mobixa) {
                        e.currentTarget.src = defaultProductImages.mobixa;
                      }
                    }}
                  />
                  {/* Subtle Dark Gradient Overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-black/40"></div>

                  {/* Top-Right: Category Badge & Compare button */}
                  <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">

                    {/* Compare Button */}
                    <button
                      type="button"
                      aria-pressed={isComparing}
                      onClick={() => toggleCompare(product)}
                      title={t(isComparing ? 'productRemoveFromCompare' : 'productAddToCompare')}
                      className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 border transition-all cursor-pointer backdrop-blur-md ${
                        isComparing
                          ? 'bg-cyan-500/90 text-white border-cyan-400'
                          : 'public-dark-action bg-black/60 text-white border-white/20 hover:bg-black/90'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>{t(isComparing ? 'productComparing' : 'compare')}</span>
                    </button>

                    {/* Category Pill */}
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg bg-brand-primary/90 text-white border border-blue-400/40 backdrop-blur-md shadow-sm">
                      {badge || category}
                    </span>
                  </div>

                  {/* Bottom of Image: Name & Subtitle overlay */}
                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <h3 className="text-xl font-semibold text-white tracking-tight drop-shadow-md">
                      {product.name}
                    </h3>
                    <p className="text-xs font-medium text-[#E2E8F0] drop-shadow-sm truncate">
                      {subtitle || `${category} ${t('productErpSystem')}`}
                    </p>
                  </div>
                </div>

                {/* 2. Card Content & Details */}
                <div className={compact ? 'p-4' : 'p-6 pt-5'}>
                  {/* Tagline / Description */}
                  <p className={`site-description text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-brand-muted'
                  }`}>
                    {tagline}
                  </p>

                  {/* Key Features Bullet List Preview */}
                  {features?.length > 0 && (
                    <div className="mt-4 space-y-1.5">
                      {features.slice(0, 2).map((feat, fIdx) => (
                        <div key={fIdx} className={`flex items-start gap-2 text-xs font-medium ${
                          isDark ? 'text-slate-200' : 'text-slate-700'
                        }`}>
                          <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isDark ? 'text-cyan-400 font-bold' : 'text-brand-link font-bold'
                          }`} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack Pills */}
                  {product.techStack && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {product.techStack.map(t => (
                        <span key={t} className={`text-[10px] font-medium px-2.5 py-0.5 rounded-md border ${
                          isDark
                            ? 'bg-slate-800 text-slate-300 border-slate-700'
                            : 'bg-slate-100 text-slate-700 border-brand-border'
                        }`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* 3. Bottom Row: Price & Action Buttons */}
              <div className={`product-card-footer ${compact ? 'px-4 py-3' : 'px-6 pb-6 pt-4'} border-t flex flex-wrap items-center justify-between gap-3 xl:flex-nowrap ${
                isDark ? 'border-slate-800/80 bg-slate-900/30' : 'border-slate-100 bg-brand-tint/50'
              }`}>
                <div className="product-card-price shrink-0">
                  <span className={`text-base font-semibold tabular-nums ${
                    isDark ? 'text-white' : 'text-brand-ink'
                  }`}>
                    {formatPrice(product.priceLKR)}
                  </span>
                </div>

                <div className="product-card-actions flex flex-wrap items-center gap-2 shrink-0 xl:flex-nowrap">
                  {/* Live Sandbox Button */}
                  <button
                    onClick={() => onOpenSandbox && onOpenSandbox(product)}
                    className={`product-card-action px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60 hover:bg-emerald-900/80'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 hover:shadow-xs'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t('liveDemo')}</span>
                  </button>

                  <a
                    href={productPath(product.id)}
                    aria-label={`${t('viewDetails')}: ${product.name}`}
                    onClick={(event) => {
                      if (!isPlainClick(event)) return;
                      event.preventDefault();
                      onSelectProduct(product);
                    }}
                    className="public-dark-action product-card-action px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 cursor-pointer transition-all bg-brand-primary hover:bg-brand-link text-white shadow-md shadow-blue-500/25 hover:shadow-lg hover:scale-[1.02]"
                  >
                    <span>{t('viewDetails')}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Floating 3-Way Comparison Tray (US1.2) */}
      {compareList.length > 0 && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-2xl p-3 sm:p-4 rounded-2xl backdrop-blur-xl border shadow-2xl flex items-center justify-between gap-3 animate-fadeIn ${
          isDark
            ? 'bg-[#090d19]/95 border-cyan-500/40 shadow-cyan-500/20 text-white'
            : 'bg-white/95 border-brand-border/90 shadow-slate-900/15 text-brand-ink'
        }`}>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {compareList.map(p => (
                <div key={p.id} className="w-8 h-8 rounded-full bg-brand-primary border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-sm">
                  {p.name.substring(0, 1)}
                </div>
              ))}
            </div>
            <div>
              <span className={`text-xs font-bold block ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                {t('productCompareSelected').replace('{count}', compareList.length)}
              </span>
              <span className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>
                {compareList.map(p => p.name).join(', ')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCompareList([])}
              className={`text-xs font-semibold p-1.5 cursor-pointer ${
                isDark ? 'text-slate-400 hover:text-white' : 'text-brand-muted hover:text-brand-ink'
              }`}
            >
              {t('productCompareClear')}
            </button>
            <button
              onClick={() => onOpenCompare && onOpenCompare(compareList)}
              className="public-dark-action px-4 py-2 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary text-white shadow-md shadow-blue-500/25 flex items-center gap-1.5 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t('productCompareMatrix')}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
