import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Check, FolderOpen, Globe, House, Info, Layers, LogOut, Menu, MessageSquare, Package, Settings, ShieldCheck, Tag, Users, X } from 'lucide-react';
import AdminAccountSettings from './AdminAccountSettings';
import { getTranslation } from '../i18n/translations';
import { isPlainClick, isServiceRoute, routePath, startsBelowHeader } from '../routes';
import './Navbar.css';

const portalSignInUrl = 'https://manage.raxwo.net/';

export default function Navbar({ 
  currentCurrency, 
  onCurrencyChange, 
  currentLang: preferredLang,
  onLangChange,
  onOpenInquiry,
  theme = 'dark',
  currentRoute = 'home',
  onRouteChange,
  currentUser,
  onLogout,
  onAdminCredentialsSaved
}) {
  const [langDropdown, setLangDropdown] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [accountSettingsOpen, setAccountSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const languageSelectorRef = useRef(null);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 60);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    if (!langDropdown) return undefined;

    const closeOnOutsidePointer = (event) => {
      if (!languageSelectorRef.current?.contains(event.target)) setLangDropdown(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setLangDropdown(false);
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [langDropdown]);

  const isDark = theme === 'dark';
  const hasDarkHeader = isScrolled || currentRoute === 'product-detail' || startsBelowHeader(currentRoute);
  const isAdmin = currentUser && (currentUser.role === 'super_admin' || currentUser.role === 'sales_admin');
  const isAdminDashboard = currentRoute === 'admin';
  const currentLang = isAdminDashboard ? 'en' : preferredLang;
  const t = (k) => getTranslation(currentLang, k);

  const navLinks = isAdmin ? [
    { label: t('adminPortal'), Icon: ShieldCheck, route: 'admin' }
  ] : [
    { label: t('home'), Icon: House, route: 'home' },
    { label: t('services'), Icon: Layers, route: 'services' },
    { label: t('products'), Icon: Package, route: 'products' },
    { label: t('pricing'), Icon: Tag, route: 'pricing' },
    { label: t('careers'), Icon: Briefcase, route: 'careers' },
    { label: t('portfolio'), Icon: FolderOpen, route: 'portfolio' },
    { label: t('ourTeam'), Icon: Users, route: 'our-team' },
    { label: t('about'), Icon: Info, route: 'about' },
    { label: t('contact'), Icon: MessageSquare, route: 'contact' }
  ];

  const languages = [
    { code: 'en', label: 'English' },
    ...(!isAdminDashboard ? [{ code: 'si', label: 'සිංහල' }] : []),
  ];

  const handleLinkClick = (event, link) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    if (onRouteChange) {
      onRouteChange(link.route);
    }
  };

  const navigationTabs = navLinks.map((link) => {
    const { Icon } = link;
    const active = (currentRoute === link.route && (!link.href || currentLang === 'si')) ||
      (link.route === 'services' && isServiceRoute(currentRoute)) ||
      (link.route === 'products' && currentRoute === 'product-detail');
    return (
      <a
        key={link.href || link.route}
        href={link.href || routePath(link.route)}
        onClick={link.href ? () => setMobileMenuOpen(false) : (event) => handleLinkClick(event, link)}
        aria-current={(currentLang === 'si' && active) || (currentRoute === link.route && !link.href) || (link.route === 'products' && currentRoute === 'product-detail') ? 'page' : undefined}
        className={`site-nav-tab ${active ? 'site-nav-active' : ''} flex min-w-0 items-center gap-2 rounded-xl px-2.5 py-2.5 text-[13px] sm:text-sm leading-snug font-semibold transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white focus-visible:ring-2 focus-visible:ring-[#0094ff] ${
          active ? 'bg-white/15 text-white' : 'text-white/80'
        }`}
      >
        <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
        {link.label}
      </a>
    );
  });

  return (
    <header className={`site-header fixed inset-x-0 z-40 px-4 sm:px-6 ${hasDarkHeader ? 'site-nav-scrolled' : ''}`}>
      <nav aria-label="Main navigation" className="site-nav relative mx-auto flex min-h-[52px] w-full max-w-[1600px] items-center justify-between gap-3">
        
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(event) => handleLinkClick(event, { route: 'home' })}
          className="site-logo-link group flex shrink-0 items-center rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <img 
            src="/raxwo-logo.png" 
            alt="RAXWO - NEXT LEVEL TECH" 
            className="site-nav-logo h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </a>

        <div id="site-mobile-navigation" className={`site-nav-links ${isAdmin ? 'site-nav-links-admin' : ''} ${mobileMenuOpen ? 'site-nav-links-open' : ''}`}>
          {navigationTabs}
        </div>

        {/* Right CTA Actions */}
        <div className="site-nav-actions ml-auto flex items-center justify-end gap-2">
          
          {/* Language Selector */}
          <div ref={languageSelectorRef} className="relative">
            <button
              aria-label={currentLang === 'si' ? 'භාෂාව තෝරන්න' : 'Select language'}
              onClick={() => {
                setLangDropdown(isOpen => !isOpen);
                setUserDropdown(false);
              }}
              className={`site-language-toggle flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                isDark 
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800/60' 
                  : 'text-white hover:text-white hover:bg-white/10 border border-brand-border'
              }`}
            >
              <Globe className={`w-3.5 h-3.5 ${isDark ? 'text-slate-400' : 'text-slate-200'}`} />
              <span>{languages.find(l => l.code === currentLang)?.label || 'English'}</span>
            </button>
            {langDropdown && (
              <div className="site-language-menu absolute right-0 top-full z-50 w-36" role="group" aria-label="Languages">
                {languages.map(l => (
                  <button
                    key={l.code}
                    type="button"
                    aria-pressed={currentLang === l.code}
                    onClick={() => {
                      if (!isAdminDashboard) onLangChange(l.code);
                      setLangDropdown(false);
                    }}
                    className={`site-language-option ${currentLang === l.code ? 'site-language-option-selected' : ''}`}
                  >
                    <span>{l.label}</span>
                    {currentLang === l.code && <Check size={15} aria-hidden="true" />}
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
                className={`site-user-button flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold cursor-pointer border transition-all ${
                  isDark 
                    ? 'bg-slate-900 border-slate-700 text-white hover:border-blue-500' 
                    : 'bg-white border-brand-border text-brand-ink hover:border-blue-500'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-brand-primary text-[10px] font-bold text-white flex items-center justify-center">
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="max-w-[90px] truncate">{currentUser.name}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded font-bold uppercase bg-brand-primary/20 text-blue-400">
                  {currentUser.role === 'super_admin' ? 'Super Admin' : currentUser.role === 'sales_admin' ? 'Sales' : 'Buyer'}
                </span>
              </button>

              {userDropdown && (
                <div className={`absolute right-0 mt-2 w-48 rounded-2xl shadow-2xl p-2 z-50 border ${
                  isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-brand-border text-brand-ink'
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
                      className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-brand-link/20 text-blue-300 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-blue-400" />
                      <span>Admin Backoffice</span>
                    </button>
                  )}

                  {isAdmin && (
                    <button type="button" className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium flex items-center gap-2 hover:bg-brand-link/20"
                      onClick={() => { setUserDropdown(false); setAccountSettingsOpen(true); }}>
                      <Settings className="h-4 w-4 text-brand-link" aria-hidden="true" /> Change email or password
                    </button>
                  )}

                  {!isAdmin && (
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
                  )}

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
              className="site-signin px-4 py-1.5 rounded-lg text-sm font-semibold text-white border border-white/20 hover:border-white/60 hover:bg-white/10 transition-all cursor-pointer shadow-sm"
            >
              {t('signIn')}
            </a>
          )}
        </div>

        <button
          type="button"
          className="site-nav-toggle"
          aria-controls="site-mobile-navigation"
          aria-expanded={mobileMenuOpen}
          aria-label={currentLang === 'si' ? (mobileMenuOpen ? 'මෙනුව වසන්න' : 'මෙනුව විවෘත කරන්න') : (mobileMenuOpen ? 'Close menu' : 'Open menu')}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

      </nav>
      {isAdmin && accountSettingsOpen && (
        <AdminAccountSettings email={currentUser.email} onClose={() => setAccountSettingsOpen(false)}
          onSaved={() => { setAccountSettingsOpen(false); onAdminCredentialsSaved(); }} />
      )}
    </header>
  );
}
