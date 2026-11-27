import React, { useState } from 'react';
import { 
  Globe, ChevronDown, Menu, X, Sun, Moon, House, Tags, Headphones, Info, Mail,
  User, ShieldCheck, LogOut, Package, Sparkles, Layers 
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

export default function Navbar({ 
  currentCurrency, 
  onCurrencyChange, 
  currentLang, 
  onLangChange,
  onOpenInquiry,
  theme = 'dark',
  onToggleTheme,
  currentRoute = 'home',
  onRouteChange,
  currentUser,
  onOpenAuthModal,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  const isDark = theme === 'dark';
  const isAdmin = currentUser && (currentUser.role === 'super_admin' || currentUser.role === 'sales_admin');
  const t = (k) => getTranslation(currentLang, k);

  const navLinks = isAdmin ? [
    { label: t('adminPortal'), route: 'admin', icon: ShieldCheck }
  ] : [
    { label: t('home'), route: 'home', icon: House },
    { label: t('products'), route: 'products', icon: Package },
    { label: t('pricing'), route: 'pricing', icon: Tags },
    { label: t('support'), route: 'support', icon: Headphones },
    { label: t('about'), route: 'about', icon: Info },
    { label: t('contact'), route: 'contact', icon: Mail }
  ];


  const languages = [
    { code: 'en', label: 'English' },
    { code: 'si', label: 'සිංහල' },
    { code: 'ta', label: 'தமிழ்' }
  ];

  const handleLinkClick = (link) => {
    if (link.external) {
      window.open(link.external, '_blank', 'noopener,noreferrer');
      setMobileMenuOpen(false);
      return;
    }
    if (onRouteChange) {
      onRouteChange(link.route);
    }
    if (link.hash && link.route === 'home') {
      setTimeout(() => {
        const el = document.querySelector(link.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
    setMobileMenuOpen(false);
  };

  const navigationTabs = navLinks.map(({ icon: Icon, ...link }) => {
    const active = currentRoute === link.route;
    return (
      <button
        key={link.route}
        type="button"
        onClick={() => handleLinkClick(link)}
        aria-current={active ? 'page' : undefined}
        className={`inline-flex min-w-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#24b4f3] transition-colors hover:bg-[#33284d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24b4f3] ${
          active ? 'bg-[#33284d] ring-1 ring-inset ring-[#24b4f3]/50' : 'bg-[#241c3c]'
        }`}
      >
        <Icon size={16} aria-hidden="true" className="shrink-0" />
        <span className="min-w-0 break-words">{link.label}</span>
      </button>
    );
  });

  return (
    <header className="relative z-50 w-full pt-3 px-6 sm:px-10 lg:px-16 xl:px-20 bg-[var(--brand-purple)]">
      <nav className="flex w-full flex-wrap items-center justify-between gap-2 py-2">
        
        {/* Brand Logo */}
        <button 
          onClick={() => onRouteChange && onRouteChange('home')}
          className="flex items-center group focus:outline-none cursor-pointer transition-all duration-200"
        >
          <img 
            src="/raxwo-logo.png" 
            alt="RAXWO - NEXT LEVEL TECH" 
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]" 
          />
        </button>

        <div className="hidden lg:flex flex-wrap items-center justify-center gap-1.5">
          {navigationTabs}
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Theme Toggle (Dark / Light Mode) */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all duration-300 border ${
              isDark 
                ? 'bg-slate-900/90 text-amber-300 hover:bg-slate-800 border-slate-700/80 shadow-sm' 
                : 'bg-white text-slate-800 hover:bg-slate-100 border-slate-300 shadow-sm'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('light')}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>{t('dark')}</span>
              </>
            )}
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => {
                setLangDropdown(!langDropdown);
                setUserDropdown(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                isDark 
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800/60' 
                  : 'text-white hover:text-white hover:bg-white/10 border border-slate-200'
              }`}
            >
              <Globe className={`w-3.5 h-3.5 ${isDark ? 'text-slate-400' : 'text-slate-200'}`} />
              <span>{languages.find(l => l.code === currentLang)?.label || 'English'}</span>
            </button>
            {langDropdown && (
              <div className={`absolute right-0 mt-2 w-32 rounded-xl shadow-2xl py-1 z-50 ${
                isDark ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'
              }`}>
                {languages.map(l => (
                  <button
                    key={l.code}
                    onClick={() => {
                      onLangChange(l.code);
                      setLangDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                      currentLang === l.code 
                        ? 'bg-indigo-600/20 text-cyan-500 font-semibold' 
                        : isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>


          {/* User Profile / Auth Button */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                  isDark 
                    ? 'bg-slate-900 border-slate-700 text-white hover:border-blue-500' 
                    : 'bg-white border-slate-200 text-slate-900 hover:border-blue-500'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-blue-600 text-[10px] font-bold text-white flex items-center justify-center">
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="max-w-[90px] truncate">{currentUser.name}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded font-bold uppercase bg-blue-600/20 text-blue-400">
                  {currentUser.role === 'super_admin' ? 'Super Admin' : currentUser.role === 'sales_admin' ? 'Sales' : 'Buyer'}
                </span>
              </button>

              {userDropdown && (
                <div className={`absolute right-0 mt-2 w-48 rounded-2xl shadow-2xl p-2 z-50 border ${
                  isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
                }`}>
                  <div className="px-3 py-2 border-b border-slate-800/60 mb-1">
                    <span className="text-xs font-bold block">{currentUser.name}</span>
                    <span className="text-[10px] text-slate-400 block">{currentUser.email}</span>
                  </div>

                  {isAdmin && (
                    <button
                      onClick={() => {
                        setUserDropdown(false);
                        if (onRouteChange) onRouteChange('admin');
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 hover:bg-blue-600/20 text-blue-300 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-blue-400" />
                      <span>Admin Backoffice</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setUserDropdown(false);
                      if (onRouteChange) onRouteChange('my-orders');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 hover:bg-slate-800/60 transition-colors cursor-pointer"
                  >
                    <Package className="w-4 h-4 text-blue-400" />
                    <span>{t('myOrders')}</span>
                  </button>

                  <button
                    onClick={() => {
                      setUserDropdown(false);
                      if (onLogout) onLogout();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t('signOut')}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                if (onRouteChange) onRouteChange('signin');
                else onOpenAuthModal();
              }}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white border border-white/20 hover:border-white/60 hover:bg-white/10 transition-all cursor-pointer shadow-sm"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`p-2 rounded-lg transition-colors cursor-pointer md:hidden ${
              isDark ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-indigo-600'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg cursor-pointer ${
              isDark ? 'bg-slate-800/80 text-slate-300' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`lg:hidden mt-3 p-4 rounded-2xl backdrop-blur-xl shadow-2xl flex flex-col gap-3 ${
          isDark ? 'bg-slate-900/95 border border-slate-800' : 'bg-white/95 border border-slate-200'
        }`}>
          <div className="grid grid-cols-2 gap-2 border-b border-slate-800/20 pb-3">
            {navigationTabs}
          </div>

          <div className="flex items-center justify-between pt-2">
            {currentUser ? (
              <div className="flex items-center justify-between w-full">
                <span className="text-xs text-slate-300">Signed in as <strong>{currentUser.name}</strong></span>
                <button
                  onClick={onLogout}
                  className="text-xs text-red-400 hover:underline"
                >
                  {t('signOut')}
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onRouteChange) onRouteChange('signin');
                  else onOpenAuthModal();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white text-center cursor-pointer shadow-md"
              >
                {t('signIn')}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
