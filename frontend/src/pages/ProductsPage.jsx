import React, { useState } from 'react';
import { Search, X, Filter, Code2 } from 'lucide-react';
import ProductGrid from '../components/ProductGrid';

export default function ProductsPage({ 
  products = [], 
  currency = 'LKR', 
  currencyRates, 
  onSelectProduct,
  onOpenSandbox,
  onOpenCompare,
  theme = 'dark',
  lang = 'en'
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTech, setActiveTech] = useState('All');
  const [activePriceTier, setActivePriceTier] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom Product List state
  const [productList, setProductList] = useState(products);

  // Sync with prop when products update
  React.useEffect(() => {
    if (products && products.length > 0) {
      setProductList(products);
    }
  }, [products]);

  const isDark = theme === 'dark';

  const categories = [
    'All',
    'Retail',
    'Hospitality',
    'Education',
    'Healthcare',
    'Construction',
    'Transport',
    'Business Services'
  ];

  const techStacks = [
    'All',
    'React',
    'Node.js',
    'Electron',
    'PostgreSQL',
    'Vue.js',
    'MySQL',
    'SQLite'
  ];

  const priceTiers = [
    { label: 'All Prices', value: 'All' },
    { label: '< LKR 70,000', value: 'under70' },
    { label: 'LKR 70K – 90K', value: '70to90' },
    { label: '> LKR 90,000', value: 'above90' }
  ];

  const filteredProducts = productList.filter(p => {
    // Category match
    const matchesCat = activeCategory === 'All' || 
      p.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
      (p.badge && p.badge.toLowerCase().includes(activeCategory.toLowerCase()));
    
    // Tech Stack match
    const matchesTech = activeTech === 'All' ||
      (p.techStack && p.techStack.some(t => t.toLowerCase() === activeTech.toLowerCase()));

    // Price Tier match
    let matchesPrice = true;
    if (activePriceTier === 'under70') matchesPrice = p.priceLKR < 70000;
    else if (activePriceTier === '70to90') matchesPrice = p.priceLKR >= 70000 && p.priceLKR <= 90000;
    else if (activePriceTier === 'above90') matchesPrice = p.priceLKR > 90000;

    // Search query match
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCat && matchesTech && matchesPrice && matchesSearch;
  });

  const categoryLabels = {
    'All': lang === 'si' ? 'සියල්ල' : lang === 'ta' ? 'அனைத்தும்' : 'All',
    'Retail': lang === 'si' ? 'සිල්ලර' : lang === 'ta' ? 'சில்ලறை' : 'Retail',
    'Hospitality': lang === 'si' ? 'හෝටල්' : lang === 'ta' ? 'விருந்தோம்பல்' : 'Hospitality',
    'Education': lang === 'si' ? 'අධ්‍යාපන' : lang === 'ta' ? 'கல்வி' : 'Education',
    'Healthcare': lang === 'si' ? 'සෞඛ්‍ය' : lang === 'ta' ? 'சுகாதாரம்' : 'Healthcare',
    'Construction': lang === 'si' ? 'ඉදිකිරීම්' : lang === 'ta' ? 'கட்டுமானம்' : 'Construction',
    'Transport': lang === 'si' ? 'ප්‍රවාහන' : lang === 'ta' ? 'போக்குவரத்து' : 'Transport',
    'Business Services': lang === 'si' ? 'ව්‍යාපාරික සේවා' : lang === 'ta' ? 'வணிக சேவைகள்' : 'Business Services'
  };

  return (
    <div className={`w-full pt-10 pb-32 px-6 sm:px-10 lg:px-16 xl:px-20 relative transition-colors duration-300 ${
      isDark ? 'text-white' : 'text-slate-900'
    }`}>
      
      {/* Header Badge & Title */}
      <div className="text-center max-w-4xl mx-auto mb-10">
        <span className={`text-[11px] font-bold tracking-[0.25em] uppercase mb-4 inline-block ${
          isDark ? 'text-cyan-400' : 'text-blue-700'
        }`}>
          {lang === 'si' ? 'RAXWO ව්‍යවසාය ERP නාමාවලිය' : lang === 'ta' ? 'RAXWO நிறுவன ERP பட்டியல்' : 'RAXWO ENTERPRISE ERP CATALOG'}
        </span>
        <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold tracking-tight leading-[1.25] mb-4 ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}>
          {lang === 'si'
            ? 'අපගේ සූදානම් කළ ERP පද්ධති'
            : lang === 'ta'
              ? 'எங்கள் ஆயத்த ERP அமைப்புகள்'
              : <>Our Ready-Made <span className="text-[#0094ff]">ERP Systems</span></>}
        </h1>
        <p className={`text-base sm:text-lg max-w-2xl mx-auto leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}>
          {lang === 'si' ? 'ඔබේ ව්‍යාපාරයට ERP Solutions, 100% Source Code අයිතිය සහ මාසික Subscription ගාස්තු නැතිව.' : lang === 'ta' ? '100% முழு மூலக் குறியீடு உரிமை மற்றும் மாதாந்திர கட்டணங்கள் இல்லாத முழுமையான வணிக தீர்வுகள்.' : 'Complete business management solutions with 100% full source code ownership & zero subscription fees.'}
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mt-8">
          <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`} />
          <input
            type="text"
            placeholder={lang === 'si' ? 'Product නම, Features හෝ Industry එක අනුව සොයන්න...' : lang === 'ta' ? 'பெயர் அல்லது அம்சங்கள் மூலம் தேடுங்கள்...' : 'Search systems by name, features, or industry...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-11 pr-28 py-3.5 rounded-2xl text-sm focus:outline-none transition-all ${
              isDark 
                ? 'bg-[#0e1428] border border-slate-700/80 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 shadow-inner' 
                : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 shadow-sm'
            }`}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className={`absolute right-24 top-1/2 -translate-y-1/2 p-1 rounded-full cursor-pointer transition-colors ${
                isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className={`absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 rounded-xl ${
            isDark ? 'bg-slate-800 text-cyan-300 border border-slate-700' : 'bg-blue-50 text-blue-700 border border-blue-100'
          }`}>
            {filteredProducts.length} {lang === 'si' ? 'ප්‍රතිඵල' : lang === 'ta' ? 'முடிவுகள்' : 'results'}
          </span>
        </div>

        {/* Multi-Faceted Filters (Category, Tech Stack, Price Tier) */}
        <div className="mt-8 space-y-4">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 border border-blue-600 scale-[1.02]'
                    : isDark 
                      ? 'bg-[#11172e] text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/80' 
                      : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm'
                }`}
              >
                {categoryLabels[cat] || cat}
              </button>
            ))}
          </div>

          {/* Sub-Filters: Tech Stack & Price Tiers */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs">
            
            {/* Tech Stack Dropdown */}
            <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${
              isDark
                ? 'bg-slate-900/90 border-slate-700 text-slate-200'
                : 'bg-white border-slate-200 text-slate-700 shadow-sm hover:border-slate-300'
            }`}>
              <Code2 className={`w-3.5 h-3.5 ${isDark ? 'text-cyan-400' : 'text-blue-600'}`} />
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Tech:</span>
              <select
                value={activeTech}
                onChange={e => setActiveTech(e.target.value)}
                className={`bg-transparent focus:outline-none cursor-pointer font-bold ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {techStacks.map(t => (
                  <option key={t} value={t} className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>{t}</option>
                ))}
              </select>
            </div>

            {/* Price Tier Dropdown */}
            <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${
              isDark
                ? 'bg-slate-900/90 border-slate-700 text-slate-200'
                : 'bg-white border-slate-200 text-slate-700 shadow-sm hover:border-slate-300'
            }`}>
              <Filter className={`w-3.5 h-3.5 ${isDark ? 'text-cyan-400' : 'text-blue-600'}`} />
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Price:</span>
              <select
                value={activePriceTier}
                onChange={e => setActivePriceTier(e.target.value)}
                className={`bg-transparent focus:outline-none cursor-pointer font-bold ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {priceTiers.map(pt => (
                  <option key={pt.value} value={pt.value} className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>{pt.label}</option>
                ))}
              </select>
            </div>

            {(activeCategory !== 'All' || activeTech !== 'All' || activePriceTier !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setActiveTech('All');
                  setActivePriceTier('All');
                  setSearchQuery('');
                }}
                className={`px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                  isDark 
                    ? 'text-cyan-300 border-cyan-500/40 hover:bg-cyan-950/40 bg-slate-900' 
                    : 'text-blue-600 bg-blue-50 border-blue-200 hover:bg-blue-100'
                }`}
              >
                Reset filters
              </button>
            )}

          </div>

        </div>
      </div>

      <ProductGrid
        products={filteredProducts}
        onSelectProduct={onSelectProduct}
        onOpenSandbox={onOpenSandbox}
        onOpenCompare={onOpenCompare}
        theme={theme}
        lang={lang}
        className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  );
}
