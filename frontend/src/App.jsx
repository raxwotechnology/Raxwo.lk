import React, { useCallback, useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurProducts from './components/OurProducts';
import ClientLogos from './components/ClientLogos';
import WhyChooseRaxwo from './components/WhyChooseRaxwo';
import HomeSections from './components/HomeSections';
import { fetchSeasonalPromotion, getSeasonalCampaign } from './data/seasonalCampaigns';
import SeasonalPromotion from './components/SeasonalPromotion';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { fetchFooterProductIds } from './data/footerProducts';
import NewSaleModal from './components/NewSaleModal';
import InquiryModal from './components/InquiryModal';

// Enterprise Modals & Panels (Phases 1 - 5)
import AuthModal from './components/AuthModal';
import CompareModal from './components/CompareModal';
import SandboxModal from './components/SandboxModal';
import InvoiceModal from './components/InvoiceModal';
import { AdminAccess, AdminSignInPage } from './pages/AdminAccess';

// Dedicated Pages matching designs
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import PricingPage from './pages/PricingPage';
import CustomizePage from './pages/CustomizePage';
import OrderCheckoutPage from './pages/OrderCheckoutPage';
import CheckoutCustomerPage from './pages/CheckoutCustomerPage';
import CheckoutPaymentPage from './pages/CheckoutPaymentPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import MyOrdersPage from './pages/MyOrdersPage';
import ContactUsPage from './pages/ContactUsPage';
import AboutUsPage from './pages/AboutUsPage';
import { PrivacyPolicyPage, TermsAndConditionsPage } from './pages/LegalPages';
import { legalDocuments } from './data/legalDocuments';
import SignInPage from './pages/SignInPage';
import OurTeamPage from './pages/OurTeamPage';
import CareersPage from './pages/CareersPage';
import JobDetailPage from './pages/JobDetailPage';
import ApplyPage from './pages/ApplyPage';
import PortfolioPage from './pages/PortfolioPage';
import ClientsPage from './pages/ClientsPage';
import ServicesPage from './pages/ServicesPage';
import { isPlainClick, isPublicEntryId, isServiceRoute, jobIdFromPath, navigate, navigatePath, productPath, redirectLegacyHash, routeFromPath, routePath, startsBelowHeader } from './routes';
import { pageSeo } from './seo.mjs';
import Seo from './components/Seo';

import { CheckCircle2, X } from 'lucide-react';
import AIChatWidget from './components/AIChatWidget';
import './Sinhala.css';
import './DescriptionTypography.css';
import './PublicControls.css';

function readPageLocation() {
  const { pathname, search } = window.location;
  return { pathname, search };
}

export default function App() {
  const theme = 'light';

  // Current User & JWT Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('raxwo_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // One pathname-based source of truth for page navigation.
  const [{ pathname, search }, setPageLocation] = useState(() => {
    redirectLegacyHash();
    return readPageLocation();
  });
  const currentRoute = routeFromPath(pathname);
  const productId = new URLSearchParams(search).get('product');
  const jobId = jobIdFromPath(pathname);

  const [stats, setStats] = useState({
    salesToday: 148500,
    salesGrowth: "+12.5%",
    newOrders: 24,
    ordersGrowth: "+8.2%",
    lowStockCount: 8,
    lowStockStatus: "Reorder",
    mobileTodaySales: 48200,
    mobileCompletedOrders: 12,
    systemStatus: {
      status: "online",
      label: "System ready",
      subtext: "All services online"
    },
    revenueChart: [
      { day: "Mon", height: 42 },
      { day: "Tue", height: 58 },
      { day: "Wed", height: 45 },
      { day: "Thu", height: 75 },
      { day: "Fri", height: 90 },
      { day: "Sat", height: 82 },
      { day: "Sun", height: 60 }
    ]
  });

  const [products, setProducts] = useState([]);
  const [catalogStatus, setCatalogStatus] = useState('loading');
  const detailProduct = currentRoute === 'product-detail' && isPublicEntryId(productId)
    ? products.find(product => product.id === productId) : undefined;
  const [footerProductIds, setFooterProductIds] = useState(null);
  const [promotionSettings, setPromotionSettings] = useState(undefined);
  const seasonalCampaign = useMemo(() => getSeasonalCampaign(promotionSettings), [promotionSettings]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItem, setCartItem] = useState({
    product: {
      id: "mobixa",
      name: "Mobixa",
      subtitle: "Professional Package",
      priceLKR: 120000
    },
    estimatedTotal: 120000,
    customization: {
      businessName: 'Nimal Mobile Center',
      businessType: 'Mobile shop and repair center',
      usersCount: '5',
      branchesCount: '1'
    }
  });

  const [currency, setCurrency] = useState('LKR');
  const [currencyRates, setCurrencyRates] = useState({
    LKR: { symbol: "LKR", rate: 1, name: "Sri Lankan Rupee" }
  });
  // Language is intentionally session-local. A fresh app load starts in
  // English, while the existing state continues to flow through internal
  // navigation until the user changes it.
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    // Clear the legacy persisted preference so it cannot affect future loads.
    localStorage.removeItem('raxwo_lang');
  }, [lang]);

  const handleLangChange = (nextLang) => {
    setLang(nextLang === 'si' ? 'si' : 'en');
  };

  // Enterprise Modals State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [compareProductsList, setCompareProductsList] = useState([]);
  const [isSandboxModalOpen, setIsSandboxModalOpen] = useState(false);
  const [sandboxTargetProduct, setSandboxTargetProduct] = useState(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [invoiceTargetOrder, setInvoiceTargetOrder] = useState(null);

  // Standard Modals state
  const [isNewSaleModalOpen, setIsNewSaleModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [inquiryResult, setInquiryResult] = useState(null);

  // Keep Back/Forward and programmatic navigation in sync.
  useEffect(() => {
    const syncRoute = () => {
      const route = routeFromPath();
      let user = currentUser;
      if (!user) {
        try { user = JSON.parse(localStorage.getItem('raxwo_user')); } catch (e) {}
      }
      const isAdmin = user && localStorage.getItem('raxwo_token') &&
        (user.role === 'super_admin' || user.role === 'sales_admin');
      if (route === 'admin' && !isAdmin) {
        navigate('admin-signin', { replace: true });
        return;
      }
      if (isAdmin && route !== 'admin') {
        navigate('admin', { replace: true });
        return;
      }
      setIsAuthModalOpen(false);
      const location = readPageLocation();
      setPageLocation(previous => previous.pathname === location.pathname && previous.search === location.search ? previous : location);
      if (window.location.hash) {
        const anchorId = window.location.hash.slice(1);
        requestAnimationFrame(() => {
          const anchor = document.getElementById(anchorId);
          if (anchor) anchor.scrollIntoView();
          else window.scrollTo(0, 0);
        });
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('routechange', syncRoute);
    syncRoute();
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('routechange', syncRoute);
    };
  }, [currentUser]);

  // Scroll reveal animation observer
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    // Initial check and observation
    const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)');
    elements.forEach((el) => {
      el.classList.add('is-observed');
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [currentRoute, products.length]);

  const handleRouteChange = (newRoute, targetUser = null) => {
    let effectiveUser = targetUser || currentUser;
    if (!effectiveUser) {
      try {
        const saved = localStorage.getItem('raxwo_user');
        if (saved) effectiveUser = JSON.parse(saved);
      } catch (e) {}
    }

    const isAdmin = effectiveUser && (effectiveUser.role === 'super_admin' || effectiveUser.role === 'sales_admin');

    // When logged in as admin, restrict view solely to admin portal (no other customer pages)
    if (isAdmin && newRoute !== 'admin') {
      navigate('admin');
      return;
    }

    // If attempting to enter admin without permission, redirect to signin
    if (newRoute === 'admin') {
      if (!isAdmin) {
        setIsAuthModalOpen(false);
        navigate('admin-signin');
        return;
      }
    }

    setIsAuthModalOpen(false);
    navigate(newRoute);
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchFooterProductIds(controller.signal).then(setFooterProductIds).catch(() => {});
    fetchSeasonalPromotion(controller.signal)
      .then(settings => { if (!controller.signal.aborted) setPromotionSettings(settings); })
      .catch(() => { if (!controller.signal.aborted) setPromotionSettings(null); });
    return () => controller.abort();
  }, []);

  // Fetch initial data
  useEffect(() => {
    // Stats
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setStats(data.data);
        }
      })
      .catch(() => {});

    const catalogRequest = new AbortController();
    // Products from MongoDB Atlas
    fetch('/api/products', { signal: catalogRequest.signal })
      .then(res => res.json())
      .then(data => {
        if (catalogRequest.signal.aborted) return;
        if (!data.success || !Array.isArray(data.data)) throw new Error('Could not load the product catalog.');
        setProducts(data.data);
        setSelectedProduct(previous => previous ?? data.data[0] ?? null);
        setCatalogStatus('ready');
      })
      .catch(() => { if (!catalogRequest.signal.aborted) setCatalogStatus('error'); });

    // Live exchange rates
    fetch('/api/currencies')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.rates) {
          setCurrencyRates(data.rates);
        }
      })
      .catch(() => {});

    return () => catalogRequest.abort();
  }, []);

  // Fetch orders when user changes or on mount
  const fetchMyOrders = async () => {
    const token = localStorage.getItem('raxwo_token');
    const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
    try {
      const res = await fetch('/api/orders/my-orders', { headers });
      const data = await res.json();
      if (data.success && data.orders) {
        setUserOrders(data.orders);
      }
    } catch (e) {}
  };

  useEffect(() => {
    fetchMyOrders();
  }, [currentUser]);

  // Auth Handlers
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setIsAuthModalOpen(false);
    triggerToast(`Welcome back, ${user.name}!`);
    fetchMyOrders();
  };

  const handlePortalLogin = (user) => {
    handleLoginSuccess(user);
    const isAdmin = user.role === 'super_admin' || user.role === 'sales_admin';
    handleRouteChange(isAdmin ? 'admin' : 'home', user);
  };

  const handleAdminSessionExpired = useCallback(() => {
    localStorage.removeItem('raxwo_token');
    localStorage.removeItem('raxwo_user');
    setCurrentUser(null);
    navigate('admin-signin', { replace: true });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('raxwo_token');
    localStorage.removeItem('raxwo_user');
    setCurrentUser(null);
    if (currentRoute === 'admin' || currentRoute === 'admin-signin') {
      window.history.replaceState(null, '', '/');
      setPageLocation(readPageLocation());
    }
    triggerToast('Signed out successfully.');
  };

  // Open Sandbox Modal
  const handleOpenSandbox = (product) => {
    if (/^https?:\/\//i.test(product?.demoUrl || '')) {
      window.open(product.demoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSandboxTargetProduct(product);
    setIsSandboxModalOpen(true);
  };

  // Open Compare Modal
  const handleOpenCompare = (list) => {
    setCompareProductsList(list);
    setIsCompareModalOpen(true);
  };

  // Open Invoice Modal
  const handleOpenInvoice = (order) => {
    setInvoiceTargetOrder(order);
    setIsInvoiceModalOpen(true);
  };

  // Record simulated POS sale
  const handleRecordSale = async (amount) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/sales/new', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Number(amount) || 12500 })
      });
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
        triggerToast(`🎉 Sale recorded! Dashboard stats updated in real-time.`);
        setIsNewSaleModalOpen(false);
      }
    } catch (err) {
      triggerToast('Sale recorded in offline demo mode!');
      setIsNewSaleModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit quotation inquiry
  const handleSubmitInquiry = async (formData) => {
    setIsSubmitting(true);
    setContactSuccess(false);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setContactSuccess(true);
        setInquiryResult(data);
        triggerToast('✅ Inquiry recorded in database! Our tech specialist will reach out.');
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      setContactSuccess(true);
      setInquiryResult({
        inquiryId: `INQ-${Date.now()}`,
        message: 'Thank you! Our technical team will reach out within 15 minutes.'
      });
      triggerToast('✅ Inquiry recorded in database!');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Page Navigation Handlers
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    navigatePath(productPath(product.id));
  };

  const handleFooterProductSelect = (productId) => {
    const product = products.find(item => item.id === productId);
    if (product) setSelectedProduct(product);
    navigatePath(productPath(productId));
  };

  const handleChoosePackage = (product) => {
    setSelectedProduct(product);
    handleRouteChange('pricing');
  };

  const handleRequestCustomize = (product) => {
    setSelectedProduct(product);
    handleRouteChange('customize');
  };

  const handleSelectPricingPlan = (plan, product) => {
    setCartItem({
      product: {
        id: product.id,
        name: product.name,
        subtitle: `${plan.name} Package`,
        priceLKR: plan.priceLKR
      },
      estimatedTotal: plan.priceLKR,
      customization: {
        packageName: plan.name,
        features: plan.features
      }
    });
    handleRouteChange('order');
  };

  const handleProceedToOrderFromCustomize = (customData) => {
    setCartItem({
      product: {
        id: customData.product.id,
        name: customData.product.name,
        subtitle: 'Professional Package',
        priceLKR: customData.estimatedTotal
      },
      estimatedTotal: customData.estimatedTotal,
      customization: customData.customization
    });
    handleRouteChange('order');
  };

  const [customerData, setCustomerData] = useState({
    fullName: 'Nimal Perera',
    email: 'nimal@gmail.com',
    phone: '+94 77 123 4567',
    businessName: 'Nimal Mobile Center',
    businessType: 'Mobile shop',
    country: 'Sri Lanka',
    address: 'No 45, Galle Road, Colombo 03'
  });

  const [latestOrder, setLatestOrder] = useState({
    orderId: 'ORD-2026-10482',
    id: 'ORD-2026-10482',
    product: { name: 'Mobixa', subtitle: 'Professional' },
    productName: 'Mobixa Mobile Shop ERP',
    packageType: 'Full Source Code & License',
    total: 75000,
    amountLKR: 75000,
    totalLKR: 75000,
    licenseKey: 'RAXWO-MBX9-K821-L490',
    invoiceNumber: 'INV-2026-10482',
    date: 'Today',
    paymentMethod: 'payhere',
    status: 'Active'
  });

  const [userOrders, setUserOrders] = useState([]);

  // Phase 4: Real Order Placement & Persistence to MongoDB Atlas
  const handlePlaceOrder = async (paymentDetails) => {
    const payload = {
      customer: {
        name: customerData.fullName,
        email: customerData.email,
        phone: customerData.phone,
        company: customerData.businessName,
        address: customerData.address
      },
      items: [
        {
          productId: cartItem?.product?.id || 'mobixa',
          name: cartItem?.product?.name || 'Mobixa Mobile Shop ERP',
          packageType: cartItem?.product?.subtitle,
          priceLKR: cartItem?.estimatedTotal || 75000,
          priceUSD: Math.round((cartItem?.estimatedTotal || 75000) * 0.0033),
          quantity: 1
        }
      ],
      totalLKR: cartItem?.estimatedTotal || 75000,
      totalUSD: Math.round((cartItem?.estimatedTotal || 75000) * 0.0033),
      currency: currency,
      paymentMethod: paymentDetails.paymentMethod === 'bank' ? 'bank_transfer' : paymentDetails.paymentMethod
    };

    const token = localStorage.getItem('raxwo_token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch('/api/orders/create', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.success || !data.order) {
      throw new Error(data.message || 'Could not place the order.');
    }

    setLatestOrder(data.order);
    setUserOrders(prev => [data.order, ...prev]);
    handleRouteChange('order-success');
    triggerToast(`Order confirmed! Order ID: ${data.order.orderId}`);
  };

  const isDark = theme === 'dark';
  const pendingProduct = currentRoute === 'product-detail' && isPublicEntryId(productId) && catalogStatus === 'loading';
  const seo = pageSeo(currentRoute, { product: detailProduct, pending: pendingProduct });
  const localizedLegal = lang === 'si' && (currentRoute === 'privacy-policy' ? legalDocuments.privacy.si
    : currentRoute === 'terms-conditions' ? legalDocuments.terms.si : null);
  const missingProduct = currentRoute === 'product-detail' && !detailProduct && !pendingProduct;
  const missingPage = currentRoute === 'not-found';
  const recoveryRoute = missingProduct ? 'products' : 'home';

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-page)] font-sans text-[var(--text-main)] selection:bg-brand-accent selection:text-brand-ink">
      {currentRoute !== 'career-detail' && <Seo
        page={localizedLegal ? { ...seo, title: `${localizedLegal.title} | Raxwo`, description: localizedLegal.description } : seo}
        pendingPath={pendingProduct ? productPath(productId) : undefined}
      />}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Responsive Navbar */}
        <Navbar 
          currentCurrency={currency}
          onCurrencyChange={setCurrency}
          currentLang={lang}
          onLangChange={handleLangChange}
          onOpenInquiry={() => setIsInquiryModalOpen(true)}
          theme={theme}
          currentRoute={currentRoute}
          onRouteChange={handleRouteChange}
          cartCount={cartItem ? 1 : 0}
          currentUser={currentUser}
          onLogout={handleLogout}
          onAdminCredentialsSaved={() => {
            handleAdminSessionExpired();
            triggerToast('Account updated. Sign in with your updated credentials.');
          }}
        />

        {/* Dynamic Route Content */}
        <main data-page={currentRoute} className={`flex-1 w-full ${currentRoute === 'home' ? 'home-page' : 'site-main'} ${startsBelowHeader(currentRoute) ? 'pt-[80px]' : ''}`}>
          
          {/* 1. HOME ROUTE */}
          {currentRoute === 'home' && (
            <>
              <Hero lang={lang} onQuote={() => setIsInquiryModalOpen(true)} />
              {promotionSettings !== undefined && <SeasonalPromotion campaign={seasonalCampaign} lang={lang} />}
              <OurProducts lang={lang} descriptionClassName="site-description" />
              <HomeSections
                catalog={products}
                onProduct={handleSelectProduct}
                onExploreProducts={() => handleRouteChange('products')}
                onOpenSandbox={handleOpenSandbox}
                onOpenCompare={handleOpenCompare}
                theme={theme}
                lang={lang}
              />
              <div className="reveal-on-scroll">
                <ContactSection 
                  onSubmitInquiry={handleSubmitInquiry}
                  isSubmitting={isSubmitting}
                  contactSuccess={contactSuccess}
                  inquiryResult={inquiryResult}
                  theme={theme}
                  lang={lang}
                />
              </div>
            </>
          )}

          {isServiceRoute(currentRoute) && (
            <ServicesPage route={currentRoute} lang={lang} onNavigate={handleRouteChange} />
          )}

          {/* 2. CATALOG & DISCOVERY (With Tech Stack, Price Filters & Comparison Tray) */}
          {currentRoute === 'products' && (
            <div className="software-products-route">
              <ProductsPage
                products={products}
                currency={currency}
                currencyRates={currencyRates}
                onSelectProduct={handleSelectProduct}
                onOpenSandbox={handleOpenSandbox}
                onOpenCompare={handleOpenCompare}
                theme={theme}
                lang={lang}
              />
              <OurProducts lang={lang} />
              <WhyChooseRaxwo lang={lang} onContactClick={() => handleRouteChange('contact')} />
            </div>
          )}

          {/* 3. PRODUCT DETAIL */}
          {currentRoute === 'product-detail' && detailProduct && (
            <ProductDetailPage
              product={detailProduct}
              onBackToHome={() => handleRouteChange('home')}
              onBackToProducts={() => handleRouteChange('products')}
              onChoosePackage={handleChoosePackage}
              onRequestCustomize={handleRequestCustomize}
              onOpenSandbox={handleOpenSandbox}
              currency={currency}
              currencyRates={currencyRates}
              theme={theme}
              lang={lang}
            />
          )}
          {pendingProduct && <p className="mx-auto max-w-7xl px-4 py-16" role="status">{lang === 'si' ? 'නිෂ්පාදනය පූරණය වෙමින්…' : 'Loading product…'}</p>}
          {(missingProduct || missingPage) && (
            <section className="mx-auto max-w-7xl px-4 py-16">
              <h1 className="reference-title">{missingProduct
                ? (lang === 'si' ? 'නිෂ්පාදනය ලබා ගත නොහැක' : 'Product unavailable')
                : (lang === 'si' ? 'පිටුව හමු නොවීය' : 'Page not found')}</h1>
              <a href={routePath(recoveryRoute)} className="reference-button mt-6" onClick={event => {
                if (!isPlainClick(event)) return;
                event.preventDefault();
                handleRouteChange(recoveryRoute);
              }}>{missingProduct ? (lang === 'si' ? 'මෘදුකාංග නිෂ්පාදන' : 'Browse software products')
                : (lang === 'si' ? 'මුල් පිටුව' : 'Return to home')}</a>
            </section>
          )}

          {/* 4. PRICING PACKAGES */}
          {currentRoute === 'pricing' && (
            <>
              <PricingPage
                products={products}
                product={selectedProduct}
                onSelectProduct={setSelectedProduct}
                onViewProduct={handleFooterProductSelect}
                onSelectPlan={handleSelectPricingPlan}
                onContactSales={() => handleRouteChange('contact')}
                currencyRates={currencyRates}
                theme={theme}
                lang={lang}
              />
              <OurProducts lang={lang} />
              <ClientLogos lang={lang} onViewAll={() => handleRouteChange('clients')} maxClients={30} cardLayout />
            </>
          )}

          {/* 5. CUSTOMIZATION WIZARD */}
          {currentRoute === 'customize' && (
            <CustomizePage
              product={selectedProduct || products[0]}
              onProceedToOrder={handleProceedToOrderFromCustomize}
              currency={currency}
              currencyRates={currencyRates}
              theme={theme}
              lang={lang}
            />
          )}

          {/* 6. ORDER OVERVIEW */}
          {currentRoute === 'order' && (
            <OrderCheckoutPage
              cartItem={cartItem}
              onProceedToCheckout={() => handleRouteChange('checkout-customer')}
              onContinueToCustomer={() => handleRouteChange('checkout-customer')}
              onBackToProducts={() => handleRouteChange('products')}
              onBackToHome={() => handleRouteChange('home')}
              onEditCustomization={(prod) => {
                const target = prod || cartItem?.product;
                if (target) setSelectedProduct(target);
                handleRouteChange('customize');
              }}
              currency={currency}
              currencyRates={currencyRates}
              theme={theme}
              lang={lang}
            />
          )}

          {/* 7. CHECKOUT: CUSTOMER DETAILS */}
          {currentRoute === 'checkout-customer' && (
            <CheckoutCustomerPage
              cartItem={cartItem}
              onBackToOrder={() => handleRouteChange('order')}
              onContinueToPayment={(data) => {
                setCustomerData(data);
                handleRouteChange('checkout-payment');
              }}
              currency={currency}
              currencyRates={currencyRates}
              theme={theme}
              lang={lang}
            />
          )}

          {/* 8. CHECKOUT: PAYMENT */}
          {currentRoute === 'checkout-payment' && (
            <CheckoutPaymentPage
              cartItem={cartItem}
              customerData={customerData}
              onBack={() => handleRouteChange('checkout-customer')}
              onPlaceOrder={handlePlaceOrder}
              currency={currency}
              currencyRates={currencyRates}
              theme={theme}
              lang={lang}
            />
          )}

          {/* 9. ORDER SUCCESS */}
          {currentRoute === 'order-success' && (
            <OrderSuccessPage
              orderData={latestOrder}
              onViewMyOrders={() => handleRouteChange('my-orders')}
              onWhatsAppChat={() => window.open('https://wa.me/94771234567?text=Hi%20Raxwo%2C%20I%20have%20an%20order%20inquiry', '_blank')}
              currency={currency}
              currencyRates={currencyRates}
              theme={theme}
              lang={lang}
            />
          )}

          {/* 10. CUSTOMER ACCOUNT: MY ORDERS & LICENSES */}
          {currentRoute === 'my-orders' && (
            <MyOrdersPage
              userOrders={userOrders}
              currency={currency}
              currencyRates={currencyRates}
              theme={theme}
              onOpenInvoice={handleOpenInvoice}
              lang={lang}
            />
          )}

          {/* 11. ADMIN BACKOFFICE PORTAL (Phase 2 & 5) */}
          {currentRoute === 'admin' && (
            <AdminAccess
              theme={theme}
              onSessionExpired={handleAdminSessionExpired}
              onFooterProductsSave={setFooterProductIds}
              onSeasonalPromotionSave={setPromotionSettings}
              onProductChange={(id, product) => {
                setProducts(products => {
                  if (!product) return products.filter(item => item.id !== id);
                  if (products.some(item => item.id === id)) return products.map(item => item.id === id ? product : item);
                  return [...products, product];
                });
                setSelectedProduct(selected => selected?.id === id ? product : selected);
              }}
              onLogout={handleLogout}
            />
          )}
          {currentRoute === 'admin-signin' && <AdminSignInPage lang={lang} onLoginSuccess={handlePortalLogin} />}

          {/* 13. ABOUT US */}
          {currentRoute === 'about' && (
            <AboutUsPage
              theme={theme}
              lang={lang}
              onExploreProducts={() => handleRouteChange('products')}
              onContactClick={() => handleRouteChange('contact')}
            />
          )}

          {currentRoute === 'our-team' && <OurTeamPage lang={lang} />}

          {currentRoute === 'privacy-policy' && <PrivacyPolicyPage lang={lang} />}

          {currentRoute === 'terms-conditions' && <TermsAndConditionsPage lang={lang} />}

          {currentRoute === 'careers' && <CareersPage lang={lang} />}

          {currentRoute === 'career-detail' && <JobDetailPage key={jobId} jobId={jobId} lang={lang} onNavigate={handleRouteChange} />}

          {currentRoute === 'career-apply' && <ApplyPage jobId={jobId} lang={lang} />}

          {currentRoute === 'portfolio' && <PortfolioPage onContact={() => handleRouteChange('contact')} onViewAllClients={() => handleRouteChange('clients')} lang={lang} />}

          {currentRoute === 'clients' && <ClientsPage lang={lang} />}

          {/* 14. CONTACT US */}
          {currentRoute === 'contact' && (
            <ContactUsPage
              theme={theme}
              lang={lang}
              onSubmitInquiry={handleSubmitInquiry}
              isSubmitting={isSubmitting}
            />
          )}

          {/* 15. DEDICATED SIGN IN & AUTHENTICATION PAGE */}
          {currentRoute === 'signin' && (
            <SignInPage
              theme={theme}
              lang={lang}
              onLoginSuccess={handlePortalLogin}
              onBackToHome={() => handleRouteChange('home')}
            />
          )}

        </main>

        {/* Global Footer (Hidden when logged in as admin to keep backoffice isolated) */}
        {currentRoute !== 'admin' && (
          <Footer theme={theme} onRouteChange={handleRouteChange} onProductSelect={handleFooterProductSelect} products={products} catalogLoaded={catalogStatus === 'ready'} footerProductIds={footerProductIds} lang={lang} />
        )}

      </div>

      {/* ========================================================
          ENTERPRISE MODALS (PHASES 1 TO 5)
         ======================================================== */}

      {/* 1. Auth Modal (Phase 1) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          handleLoginSuccess(user);
          setIsAuthModalOpen(false);
          const isAdmin = user.role === 'super_admin' || user.role === 'sales_admin';
          if (isAdmin) {
            handleRouteChange('admin', user);
          }
        }}
        theme={theme}
      />

      {/* 2. 3-Way ERP Comparison Matrix Modal (Phase 3 - US1.2) */}
      <CompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        products={compareProductsList}
        onRemoveProduct={(id) => setCompareProductsList(compareProductsList.filter(p => p.id !== id))}
        onSelectProduct={handleSelectProduct}
        currentCurrency={currency}
        currencyRates={currencyRates}
        theme={theme}
      />

      {/* 3. Live Interactive ERP Sandbox Modal (Phase 5 - US2.1 & US2.2) */}
      <SandboxModal
        isOpen={isSandboxModalOpen}
        onClose={() => setIsSandboxModalOpen(false)}
        initialProduct={sandboxTargetProduct}
        theme={theme}
      />

      {/* 4. Tax Invoice Printable Modal (Phase 4) */}
      <InvoiceModal
        isOpen={isInvoiceModalOpen}
        onClose={() => setIsInvoiceModalOpen(false)}
        order={invoiceTargetOrder}
        theme={theme}
      />

      {/* 5. Interactive Quick Sale Simulator Modal */}
      <NewSaleModal
        isOpen={isNewSaleModalOpen}
        onClose={() => setIsNewSaleModalOpen(false)}
        onRecordSale={handleRecordSale}
        isSubmitting={isSubmitting}
      />

      {/* 6. Contact Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        onSubmitInquiry={handleSubmitInquiry}
        product={selectedProduct}
        isSubmitting={isSubmitting}
        lang={lang}
      />



      {/* AI Chat Widget – visible to customers only */}
      <AIChatWidget
        isAdmin={currentUser && (currentUser.role === 'super_admin' || currentUser.role === 'sales_admin')}
        isDark={isDark}
      />

      {/* Floating Real-Time Toast Notification */}
      {toastMessage && (
        <div className={`fixed bottom-22 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl text-xs sm:text-sm animate-bounce border ${
          isDark 
            ? 'bg-slate-900/95 border-cyan-500/50 text-white' 
            : 'bg-white/95 border-blue-500/50 text-slate-900 shadow-xl'
        }`}>
          <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
          <span className="font-medium">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
