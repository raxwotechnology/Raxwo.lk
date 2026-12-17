import React from 'react';
import { Lock } from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { isPlainClick, navigate, routePath } from '../routes';

export default function Footer({ theme = 'dark', onRouteChange, onProductSelect, lang = 'en' }) {
  const t = (k) => getTranslation(lang, k);
  const additionalProducts = [
    { id: 'gymora', label: 'footerGymora', icon: '🏋️' },
    { id: 'pharmacare', label: 'footerPharmaCare', icon: '💊' },
    { id: 'eduportal', label: 'footerEduPortal', icon: '🎓' },
    { id: 'swiftlogix', label: 'footerSwiftLogix', icon: '🚚' },
  ];
  const quickLinks = [
    { route: 'home', label: t('home') },
    { route: 'services', label: t('services') },
    { route: 'products', label: t('products') },
    { route: 'pricing', label: t('pricing') },
    { route: 'careers', label: t('careers') },
    { route: 'portfolio', label: t('portfolio') },
    { route: 'our-team', label: t('ourTeam') },
    { route: 'about', label: t('about') },
    { route: 'contact', label: t('contact') },
  ];
  const serviceLinks = [
    { route: 'services', label: lang === 'si' ? t('allServices') : 'All Services' },
    { route: 'development-hub', hash: 'service-development-custom-software', label: lang === 'si' ? 'අභිරුචි මෘදුකාංග සංවර්ධනය' : 'Custom Software Development' },
    { route: 'development-hub', hash: 'service-development-web-mobile', label: lang === 'si' ? 'Web සහ Mobile App සංවර්ධනය' : 'Web & Mobile App Development' },
    { route: 'development-hub', hash: 'service-development-erp-pos', label: lang === 'si' ? 'ERP සහ POS සංවර්ධනය' : 'ERP & POS Development' },
    { route: 'creative-design-studio', hash: 'service-creative-ui-ux', label: lang === 'si' ? 'UI/UX නිර්මාණය' : 'UI/UX Design' },
    { route: 'creative-design-studio', hash: 'service-creative-brand-identity', label: lang === 'si' ? 'Brand Identity නිර්මාණය' : 'Brand Identity Design' },
    { route: 'creative-design-studio', hash: 'service-creative-graphic-design', label: lang === 'si' ? 'Graphic සහ Digital Design' : 'Graphic & Digital Design' },
    { route: 'marketing-lab', hash: 'service-marketing-seo', label: lang === 'si' ? 'SEO සහ Website Optimization' : 'SEO & Website Optimization' },
    { route: 'marketing-lab', hash: 'service-marketing-social', label: lang === 'si' ? 'Social Media කළමනාකරණය' : 'Social Media Management' },
    { route: 'marketing-lab', hash: 'service-marketing-advertising', label: lang === 'si' ? 'ඩිජිටල් ප්‍රචාරණය' : 'Digital Advertising' },
  ];
  const handleNav = (event, route, hash) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    if (hash) navigate(route, { hash });
    else onRouteChange?.(route);
  };

  return (
    <footer className="raxwo-footer relative w-full bg-black text-white pt-14 pb-8 px-6 sm:px-10 lg:px-16 xl:px-20 overflow-hidden font-sans">

      {/* World Map Silhouette Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60 bg-center bg-no-repeat bg-cover select-none"
        style={{
          backgroundImage: `url('/world-map.svg')`
        }}
      />

      <div className="raxwo-footer-inner relative z-10">

        {/* 4 Columns Top Grid */}
        <div className="raxwo-footer-columns grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-14 pb-12">

          {/* Column 1: Brand Logo & Contact */}
          <div className="flex flex-col space-y-5">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/"
                onClick={(event) => handleNav(event, 'home')}
                className="text-left focus:outline-none cursor-pointer group"
              >
                <img
                  src="/raxwo-logo.png"
                  alt="RAXWO - NEXT LEVEL TECH"
                  className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </a>
            </div>

            {/* Head Office */}
            <div className="raxwo-footer-contact space-y-1 text-sm pt-1">
              <span className="text-[var(--brand-blue)] font-bold block text-sm sm:text-[15px]">
                Head Office:
              </span>
              <a
                href="https://www.google.com/maps/place/?q=place_id:ChIJsYkM3zr_4joRR7-Gq67e8rc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[var(--brand-blue)] transition-colors font-bold block text-sm sm:text-[15px]"
              >
                71/1/4 Wathurugama Rd, Gampaha
              </a>
            </div>

            {/* Contact */}
            <div className="raxwo-footer-contact space-y-1 text-sm pt-1">
              <span className="text-[var(--brand-blue)] font-bold block text-sm sm:text-[15px]">
                {t('contactLabel')}
              </span>
              <a
                href="tel:+94743573333"
                className="text-white hover:text-[var(--brand-blue)] transition-colors font-bold block text-sm sm:text-[15px]"
              >
                +94 74 357 3333
              </a>
              <a
                href="tel:+94783573333"
                className="text-white hover:text-[var(--brand-blue)] transition-colors font-bold block text-sm sm:text-[15px]"
              >
                +94 78 357 3333
              </a>
            </div>

            <div className="raxwo-footer-contact space-y-1 text-sm pt-1">
              <span className="text-[var(--brand-blue)] font-bold block text-sm sm:text-[15px]">
                {t('emailLabel')}
              </span>
              <a href="mailto:contact@raxwo.net" className="text-white hover:text-[var(--brand-blue)] transition-colors font-bold block break-words text-sm sm:text-[15px]">
                contact@raxwo.net
              </a>
              <a href="mailto:raxwotechnology@gmail.com" className="text-white hover:text-[var(--brand-blue)] transition-colors font-bold block break-words text-sm sm:text-[15px]">
                raxwotechnology@gmail.com
              </a>
            </div>

            {/* Social Icons (5 Cyan/Blue Circular Buttons) */}
            <div className="flex items-center gap-2.5 pt-2">
              {/* Facebook */}
              <a
                href="https://web.facebook.com/Raxwo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === 'si' ? 'Raxwo Facebook පිටුව' : 'Raxwo on Facebook'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--brand-blue)] hover:bg-brand-link flex items-center justify-center text-white transition-transform hover:scale-110 shadow-md shadow-blue-500/20"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/raxwo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === 'si' ? 'Raxwo Instagram පිටුව' : 'Raxwo on Instagram'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--brand-blue)] hover:bg-brand-link flex items-center justify-center text-white transition-transform hover:scale-110 shadow-md shadow-blue-500/20"
              >
                <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@RaxwoTechnology"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === 'si' ? 'Raxwo YouTube නාලිකාව' : 'Raxwo on YouTube'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--brand-blue)] hover:bg-brand-link flex items-center justify-center text-white transition-transform hover:scale-110 shadow-md shadow-blue-500/20"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/raxwo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === 'si' ? 'Raxwo LinkedIn පිටුව' : 'Raxwo on LinkedIn'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--brand-blue)] hover:bg-brand-link flex items-center justify-center text-white transition-transform hover:scale-110 shadow-md shadow-blue-500/20"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.761 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@raxwotech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === 'si' ? 'Raxwo TikTok පිටුව' : 'Raxwo on TikTok'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--brand-blue)] hover:bg-brand-link flex items-center justify-center text-white transition-transform hover:scale-110 shadow-md shadow-blue-500/20"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.11V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3 15.68a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.49v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.86-.1z"/>
                </svg>
              </a>
              <a
                href={routePath('admin')}
                onClick={(event) => handleNav(event, 'admin')}
                aria-label={lang === 'si' ? 'Admin පිවිසුම' : 'Admin access'}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:h-8 sm:w-8"
              >
                <Lock aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div className="space-y-4">
            <h4 className="text-[var(--brand-blue)] font-bold text-[17px] sm:text-[18px]">
              {lang === 'si' ? t('quickLinks') : 'Quick links'}
            </h4>
            <ul className="space-y-3.5 text-[13px] sm:text-[14px] font-bold text-white">
              {quickLinks.map(({ route, href, label }) => (
                <li key={route || href}>
                  <a href={href || routePath(route)}
                    onClick={href ? undefined : (event) => handleNav(event, route)}
                    className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4">
            <h4 className="text-[var(--brand-blue)] font-bold text-[17px] sm:text-[18px]">
              {lang === 'si' ? t('services') : 'Services'}
            </h4>
            <ul className="space-y-3.5 text-[13px] sm:text-[14px] font-bold text-white">
              {serviceLinks.map(({ route, hash, label }) => (
                <li key={hash || route}>
                  <a
                    href={`${routePath(route)}${hash ? `#${hash}` : ''}`}
                    onClick={(event) => handleNav(event, route, hash)}
                    className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Products */}
          <div className="space-y-4">
            <h4 className="text-[var(--brand-blue)] font-bold text-[17px] sm:text-[18px]">
              {t('footerProductsHeading')}
            </h4>
            <ul className="space-y-3.5 text-[13px] sm:text-[14px] font-bold text-white">
              <li>
                <a href={routePath('products')}
                  onClick={(event) => handleNav(event, 'products')}
                  className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span>{t('allSoftwareProducts')}</span>
                </a>
              </li>
              <li>
                <a href={routePath('products')}
                  onClick={(event) => handleNav(event, 'products')}
                  className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span>{t('footerMobileShop')}</span>
                  <span>📱</span>
                </a>
              </li>
              <li>
                <a href={routePath('products')}
                  onClick={(event) => handleNav(event, 'products')}
                  className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span>{t('footerSalon')}</span>
                  <span>💇</span>
                </a>
              </li>
              <li>
                <a href={routePath('products')}
                  onClick={(event) => handleNav(event, 'products')}
                  className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span>{t('footerRestaurantHotel')}</span>
                  <span>🍽️</span>
                </a>
              </li>
              <li>
                <a href={routePath('products')}
                  onClick={(event) => handleNav(event, 'products')}
                  className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span>{t('footerHardwareDistribution')}</span>
                  <span>🏗️</span>
                </a>
              </li>
              <li>
                <a href={routePath('products')}
                  onClick={(event) => handleNav(event, 'products')}
                  className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span>{t('footerRetailGrocery')}</span>
                  <span>🛒</span>
                </a>
              </li>
              {additionalProducts.map(({ id, label, icon }) => (
                <li key={id}>
                  <a href={`${routePath('product-detail')}?product=${id}`}
                    onClick={(event) => {
                      if (!isPlainClick(event)) return;
                      event.preventDefault();
                      onProductSelect?.(id);
                    }}
                    className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                  >
                    <span>{t(label)}</span>
                    <span>{icon}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Subtle Divider Line */}
        <div className="w-full border-t border-[#1a1a1a] mb-6"></div>

        {/* Bottom Bar: Copyright & Privacy / Terms */}
        <div className="raxwo-footer-legal flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm font-bold text-white gap-3">
          <p>©2026 – Raxwo (Pvt) ltd. | All Rights Reserved</p>

          <div className="flex items-center gap-3">
            <a href={routePath('privacy-policy')}
              onClick={(event) => handleNav(event, 'privacy-policy')}
              className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-white font-bold"
            >
              {lang === 'si' ? t('privacyPolicy') : 'Privacy Policy'}
            </a>
            <span className="text-brand-muted font-normal">|</span>
            <a href={routePath('terms-conditions')}
              onClick={(event) => handleNav(event, 'terms-conditions')}
              className="hover:text-[var(--brand-blue)] transition-colors cursor-pointer text-white font-bold"
            >
              {lang === 'si' ? t('termsConditions') : 'Terms & Conditions'}
            </a>
          </div>
        </div>

      </div>

      {/* Floating Bottom-Right WhatsApp Button */}
      <a
        href="https://wa.me/94743573333?text=Hi%20Raxwo%2C%20I%20would%20like%20to%20inquire%20about%20your%20ERP%20solutions."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 rounded-full overflow-hidden shadow-[0_8px_25px_rgba(37,211,102,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer bg-[#25D366] flex items-center justify-center"
        style={{ width: '52px', height: '52px' }}
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

    </footer>
  );
}
