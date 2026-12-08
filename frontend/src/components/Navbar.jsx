import React, { useState } from 'react';
import { Globe, Menu, X, LogOut, Package, ShieldCheck } from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { isPlainClick, routePath } from '../routes';

const portalSignInUrl = 'https://manage.raxwo.net/';

export default function Navbar({ 
  currentCurrency, 
  onCurrencyChange, 
  currentLang, 
  onLangChange,
  onOpenInquiry,
  theme = 'dark',
  currentRoute = 'home',
  onRouteChange,
  currentUser,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  const isDark = theme === 'dark';
  const isAdmin = currentUser && (currentUser.role === 'super_admin' || currentUser.role === 'sales_admin');
  const t = (k) => getTranslation(currentLang, k);

  const navLinks = isAdmin ? [
    { label: t('adminPortal'), route: 'admin' }
  ] : [
    { label: t('home'), route: 'home' },
    { label: t('services'), route: 'home', href: `${routePath('home')}#solutions` },
    { label: t('products'), route: 'products' },
    { label: t('pricing'), route: 'pricing' },
    { label: t('careers'), route: 'careers' },
    { label: t('ourTeam'), route: 'our-team', href: 'https://manage.raxwo.net/team' },
    { label: t('about'), route: 'about' },
    { label: t('portfolio'), route: 'portfolio' },
    { label: t('contact'), route: 'contact' }
  ];


  const languages = [
    { code: 'en', label: 'English' },
    { code: 'si', label: 'සිංහල' }
  ];

  const handleLinkClick = (event, link) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    if (onRouteChange) {
      onRouteChange(link.route);
    }
    setMobileMenuOpen(false);
  };

  const navigationTabs = navLinks.map((link) => {
    const active = currentRoute === link.route && !link.href;
    return (
      <a
        key={link.href || link.route}
        href={link.href || routePath(link.route)}
        onClick={(event) => link.href ? setMobileMenuOpen(false) : handleLinkClick(event, link)}
        aria-current={active && !link.href ? 'page' : undefined}
        className={`min-w-0 whitespace-nowrap rounded-md px-2 py-2 text-[15px] font-semibold transition-colors lg:text-base hover:text-[var(--brand-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] ${
          active ? 'text-[var(--brand-blue)]' : 'text-white'
        }`}
      >
        {link.label}
      </a>
    );
  });

  return (
    <header className="relative z-50 w-full pt-3 px-6 sm:px-10 lg:px-12 xl:px-16 bg-[var(--brand-purple)]">
      <nav className="flex w-full flex-wrap items-center justify-between gap-2 py-2 2xl:flex-nowrap">
        
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(event) => handleLinkClick(event, { route: 'home' })}
          className="flex items-center group focus:outline-none cursor-pointer transition-all duration-200"
        >
          <img 
            src="/raxwo-logo.png" 
            alt="RAXWO - NEXT LEVEL TECH" 
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]" 
          />
        </a>

        <div className="order-3 hidden w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 2xl:order-none 2xl:flex 2xl:w-auto 2xl:flex-nowrap 2xl:gap-x-4">
          {navigationTabs}
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex shrink-0 items-center gap-2">
          
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => {
                setLangDropdown(!langDropdown);
                setUserDropdown(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-colors ${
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
                    className={`w-full text-left px-3 py-1.5 text-sm transition-colors cursor-pointer ${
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
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold cursor-pointer border transition-all ${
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
                    <span className="text-sm font-bold block">{currentUser.name}</span>
                    <span className="text-[10px] text-slate-400 block">{currentUser.email}</span>
                  </div>

                  {isAdmin && (
                    <button
                      onClick={() => {
                        setUserDropdown(false);
                        if (onRouteChange) onRouteChange('admin');
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-blue-600/20 text-blue-300 transition-colors cursor-pointer"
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
                    className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-slate-800/60 transition-colors cursor-pointer"
                  >
                    <Package className="w-4 h-4 text-blue-400" />
                    <span>{t('myOrders')}</span>
                  </button>

                  <button
                    onClick={() => {
                      setUserDropdown(false);
                      if (onLogout) onLogout();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t('signOut')}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <a
              href={portalSignInUrl}
              className="px-4 py-1.5 rounded-lg text-sm font-semibold text-white border border-white/20 hover:border-white/60 hover:bg-white/10 transition-all cursor-pointer shadow-sm"
            >
              {t('signIn')}
            </a>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex 2xl:hidden items-center gap-2">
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
        <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-white/15 bg-[var(--brand-purple)] p-4 shadow-2xl 2xl:hidden">
          <div className="grid grid-cols-1 gap-2 border-b border-white/15 pb-3 sm:grid-cols-2">
            {navigationTabs}
          </div>

          <div className="flex items-center justify-between pt-2">
            {currentUser ? (
              <div className="flex items-center justify-between w-full">
                <span className="text-sm text-slate-300">Signed in as <strong>{currentUser.name}</strong></span>
                <button
                  onClick={onLogout}
                  className="text-sm text-red-400 hover:underline"
                >
                  {t('signOut')}
                </button>
              </div>
            ) : (
              <a
                href={portalSignInUrl}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white text-center cursor-pointer shadow-md"
              >
                {t('signIn')}
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
