import React, { useState } from 'react';
import ProductModulePreview from '../components/ProductModulePreview';
import { expandProductWalkthrough } from '../data/productWalkthrough';
import { getLocalizedProduct, localizeProductModules } from '../data/productDetailTranslations';
import { getTranslation } from '../i18n/translations';
import { isPlainClick } from '../routes';
import { ArrowDown, ArrowRight, Check, CheckCircle2, Monitor, PackageCheck, Smartphone, Star, Tablet, Wrench } from 'lucide-react';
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

function MoreDetailsButton({ label, walkthroughId }) {
  return (
    <button
      type="button"
      onClick={() => document.getElementById(walkthroughId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      className="inline-flex min-w-[250px] items-center justify-center gap-2 rounded-xl border border-[#DC2626] bg-[#DC2626] px-9 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
    >
      <span>{label}</span>
      <ArrowDown aria-hidden="true" className="h-4 w-4" />
    </button>
  );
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
  lang = 'en'
}) {
  const isDark = theme === 'dark';
  const [previewMode, setPreviewMode] = useState('pc');
  const t = (key) => getTranslation(lang, key);
  const walkthroughId = `product-walkthrough-${product?.id || 'default'}`;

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
  const p = getLocalizedProduct(sourceProduct, lang);

  const formatPrice = (lkrAmount) => {
    if (!currencyRates || !currencyRates[currency]) {
      return `LKR ${Number(lkrAmount).toLocaleString()}`;
    }
    const rateInfo = currencyRates[currency];
    const converted = Math.round(lkrAmount * rateInfo.rate);
    return `${rateInfo.symbol} ${converted.toLocaleString()}`;
  };

  // Dynamic modules database matching user reference photos (DineFlow, Mobixa, Gymora, Exxplan, PharmaCare, etc.)
  const productModules = {
    dineflow: [
      {
        moduleNumber: "MODULE 01 — ORDER BILLING",
        title: "Fast Touch POS Terminal & Order Modes",
        description: "Designed for extreme speed during dinner rushes. Counter staff seamlessly toggle between Dine-In, Takeaway, and Delivery orders with photo item buttons, course sequencing, custom cooking modifiers, and rapid bill settlement.",
        bullets: [
          { label: "Multi-Mode Dining", text: "Select Dine-in with table assignment, Quick Takeaway counter billing, or Phone Delivery orders in one tap." },
          { label: "Cooking Modifiers & Notes", text: "Add customer special requests (e.g. Less Spicy, No Cheese, Extra Gravy) directly to kitchen tickets." },
          { label: "Course Sequencing", text: "Fire Starters, Main Courses, and Desserts in coordinated rounds to ensure smooth food delivery." },
          { label: "Flexible Bill Splitting", text: "Split checks by specific items, split bills equally among diners, and accept split Cash/Card tenders." }
        ],
        type: "pos-terminal"
      },
      {
        moduleNumber: "MODULE 02 — DINING ROOM FLOOR",
        title: "Interactive Table Layout & Waiter Tablet Panel",
        description: "Full visual control over your dining area. Color-coded table layouts reflect real-time dining progress, while mobile tablet modes allow waiters to punch orders directly at tableside with zero handwriting mistakes.",
        bullets: [
          { label: "Color-Coded Table Status", text: "Real-time visual indicators for Available (Green), Occupied (Blue), Bill Printed (Yellow), and Cleaning (Gray)." },
          { label: "Table Merging & Shifting", text: "Merge tables together for large tour groups or transfer guest bills seamlessly when parties relocate." },
          { label: "Tableside Waiter Tablets", text: "Waiters carry Android/iPad tablets directly to tables, taking orders that transmit wirelessly to the kitchen." },
          { label: "Covers & Seating Analytics", text: "Track guest seat counts per table to evaluate dining turn rates and revenue per seat." }
        ],
        type: "table-layout"
      },
      {
        moduleNumber: "MODULE 03 — KITCHEN AUTOMATION",
        title: "Kitchen Display System (KDS) & Automated KOT Printing",
        description: "Connect front-of-house staff directly with kitchen chefs. Orders punched at the POS or waiter tablets instantly route to thermal KOT printers at designated kitchen prep stations or appear on interactive KDS kitchen screens.",
        bullets: [
          { label: "Multi-Station Routing", text: "Automatically route steaks to Grill station, fries to Fryer station, and cocktails to the Bar (BOT)." },
          { label: "Digital Kitchen Screen (KDS)", text: "Chefs view incoming orders with elapsed prep timers and color-coded delay warnings." },
          { label: "Automated KOT Printing", text: "High-speed thermal KOT tickets print with table number, waiter name, order timestamp, and special cooking notes." },
          { label: "Order Ready Bumping", text: "Tap to mark dishes as ready; front-of-house runners receive instant notifications for prompt service." }
        ],
        type: "kds-screen"
      },
      {
        moduleNumber: "MODULE 04 — CONTACTLESS DINING",
        title: "Contactless Digital QR Menu on Guest Mobile",
        description: "Deliver a modern, contactless dining experience. Guests scan unique tabletop QR codes on their smartphones to view live food menus with rich dish photos, dietary badges, allergens, and multi-language translations.",
        bullets: [
          { label: "Instant Smartphone Access", text: "No mobile app download required; guests scan the table QR code to open the digital food menu." },
          { label: "Visual Dishes & Dietary Badges", text: "Display high-definition dish images, spice levels, vegetarian/vegan tags, and allergen warnings." },
          { label: "Self-Ordering & Waiter Calling", text: "Guests can submit orders directly from their smartphone or tap a button to request a waiter or bill." },
          { label: "Live Menu Item Out-of-Stock", text: "Mark sold-out daily specials immediately on the digital menu to avoid customer disappointment." }
        ],
        type: "qr-menu"
      }
    ],

    mobixa: [
      {
        moduleNumber: "MODULE 01 — COUNTER POS & IMEI",
        title: "IMEI Barcode Scanning & Handset Sales",
        description: "High-speed mobile phone selling interface with individual 15-digit IMEI verification. Scan handset barcodes to instantly check warranty duration, supplier source, and accessory bundling.",
        bullets: [
          { label: "Dual-IMEI Validation", text: "Track both SIM 1 & SIM 2 IMEIs per phone with TRCSL legal registration verification." },
          { label: "Warranty Serial Tracking", text: "Print manufacturer & company warranty periods directly on the customer's thermal invoice." },
          { label: "Accessory Stock Depletion", text: "Auto-deduct cases, tempered glasses, and chargers from live stock upon scanning." },
          { label: "Trade-in / Old Phone Exchange", text: "Deduct second-hand buyback valuation directly from new smartphone checkout totals." }
        ],
        type: "mobixa-pos"
      },
      {
        moduleNumber: "MODULE 02 — REPAIR WORKSHOP",
        title: "Digital Job Cards & Technician Assignment",
        description: "Manage phone repair intake with customer fault checklists, initial diagnostic quotes, and technician job routing. Technicians track spare parts used and calculate job-level commissions.",
        bullets: [
          { label: "Intake Inspection Sheet", text: "Record screen condition, existing scratches, battery health, and PIN/pattern code with signature." },
          { label: "Automated SMS Status Alerts", text: "Send automated SMS to customer when repair begins, parts are ordered, or device is ready for pickup." },
          { label: "Spare Part Allocation", text: "Directly assign displays, batteries, or IC chips to specific jobs to prevent workshop pilferage." },
          { label: "Technician Commissions", text: "Calculate repair engineer earnings per completed repair job automatically." }
        ],
        type: "mobixa-repair"
      },
      {
        moduleNumber: "MODULE 03 — ACCESSORIES INVENTORY",
        title: "Multi-Bin Stock Control & Reorder Triggers",
        description: "Eliminate accessory shortages with visual low-stock alerts. Categorize products by phone brand and model (Apple, Samsung, Xiaomi) with bulk supplier purchase orders.",
        bullets: [
          { label: "Model Compatibility Matrix", text: "Find compatible cases and cables across different phone releases instantly." },
          { label: "Automated Reorder Alerts", text: "Receive notifications when fast-moving screen protectors or cables drop below safety thresholds." },
          { label: "Supplier Ledger & Credit", text: "Track supplier outstanding balances, post-dated cheques, and warranty return RMAs." },
          { label: "Multi-Branch Stock Transfer", text: "Transfer handsets and accessories between head office and branch counters with gate passes." }
        ],
        type: "mobixa-stock"
      },
      {
        moduleNumber: "MODULE 04 — OWNER MOBILE PORTAL",
        title: "CEO Live Dashboard & Cash Audit",
        description: "Check your shop's revenue, cash register balances, and repair queue in real-time from anywhere using your smartphone.",
        bullets: [
          { label: "Real-Time Sales Feeds", text: "View today's counter cash, card transactions, and profit margins updated live." },
          { label: "Shift Drawer Reconciliation", text: "Compare expected cash against physical cashier drawer count to stop till discrepancies." },
          { label: "Uncollected Repair Warning", text: "Filter long-pending customer devices waiting over 30 days for follow-up reminders." },
          { label: "Cloud Remote Access", text: "Review multi-branch operations securely over SSL from any mobile browser." }
        ],
        type: "mobixa-owner"
      }
    ],

    gymora: [
      {
        moduleNumber: "MODULE 01 — MEMBER ACCESS",
        title: "Biometric Fingerprint & RFID Turnstile Gate",
        description: "Control gym floor entry with automated hardware integration. Members tap their RFID key fob or fingerprint scanner at turnstiles; the screen validates active subscriptions in 0.2 seconds.",
        bullets: [
          { label: "Turnstile Gate Relay", text: "Direct hardware trigger via LAN/USB relay board to unlock turnstiles for valid active members." },
          { label: "Expired Member Lockout", text: "Automatically denies entry with visual alert and prompt to renew expired subscriptions." },
          { label: "Peak Hour Occupancy", text: "Monitor live gym floor head-count to optimize trainer schedules and workout flow." },
          { label: "Member Photo ID Display", text: "Shows member photo and name on front-desk monitor to prevent card sharing." }
        ],
        type: "gymora-access"
      },
      {
        moduleNumber: "MODULE 02 — SUBSCRIPTION BILLING",
        title: "Recurring Membership Plans & WhatsApp Alerts",
        description: "Automate 1-month, 3-month, 6-month, and annual membership packages. Automated WhatsApp and SMS reminders keep renewal rates high and eliminate unpaid workouts.",
        bullets: [
          { label: "WhatsApp Expiry Alerts", text: "Send renewal messages with payment link 7 days and 1 day before plan expires." },
          { label: "Package Customization", text: "Define Gym Only, Gym + Cardio, VIP Personal Training, or CrossFit access tiers." },
          { label: "Freezing & Suspensions", text: "Pause memberships for traveling or medical leave with configurable freeze duration limits." },
          { label: "Online Card & Cash Receipting", text: "Accept PayHere, bank transfers, or cash payments with instant printable digital receipts." }
        ],
        type: "gymora-billing"
      },
      {
        moduleNumber: "MODULE 03 — TRAINERS & CLASSES",
        title: "Personal Trainer Schedules & Client Progress",
        description: "Empower fitness instructors to manage one-on-one PT slots, group spinning/Zumba classes, and record client body measurements and diet progress.",
        bullets: [
          { label: "PT Slot Booking", text: "Prevent trainer double-booking with interactive visual calendar for 1-hour workout sessions." },
          { label: "Trainer Commission Matrix", text: "Calculate monthly trainer split percentage from personal training fees automatically." },
          { label: "Body Composition Logs", text: "Track weight, body fat %, muscle mass, and measurements with milestone charts." },
          { label: "Digital Workout Cards", text: "Create customized exercise routines for chest, back, legs, and cardio accessible on member mobile." }
        ],
        type: "gymora-trainers"
      },
      {
        moduleNumber: "MODULE 04 — SUPPLEMENT BAR POS",
        title: "Juice Bar, Protein Shakes & Merchandise POS",
        description: "Boost fitness center revenues with a high-speed supplement counter. Sell whey protein scoops, pre-workout drinks, water, and gym gear with barcode scanning.",
        bullets: [
          { label: "Quick Touch POS", text: "Big touch buttons for protein shakes, energy drinks, and bottled water for instant counter checkout." },
          { label: "Member Tab Accounts", text: "Allow premium members to charge supplements to their running account for month-end settlement." },
          { label: "Supplement Expiry Tracking", text: "Track batch numbers and expiration dates on vitamins, BCAAs, and protein tubs." },
          { label: "Thermal Receipt Printing", text: "Print 58mm/80mm receipts with QR codes for gym events and special promotions." }
        ],
        type: "gymora-pos"
      }
    ]
  };

  // Generate modules for products not explicitly in dictionary
  const baseModules = productModules[p.id] || [
    {
      moduleNumber: "MODULE 01 — CORE OPERATIONS",
      title: `${p.name} High-Speed POS & Transaction Engine`,
      description: `Engineered specifically for ${p.subtitle}. Process daily customer transactions with rapid barcode scanning, flexible tender methods, and compliance with Sri Lankan VAT & SSCL standards.`,
      bullets: [
        { label: "High-Speed Billing", text: "Process checkouts in under 2 seconds with keyboard shortcuts and touchscreen optimization." },
        { label: "Tax Compliance", text: "Automated VAT and SSCL calculations with RAMIS formatted receipts and reports." },
        { label: "Offline-First Engine", text: "Continuous billing during internet drops with automatic cloud syncing on reconnection." },
        { label: "Hardware Plug & Play", text: "Seamless integration with ESC/POS thermal printers, cash drawers, and barcode readers." }
      ],
      type: "generic-pos"
    },
    {
      moduleNumber: "MODULE 02 — INVENTORY & STOCK",
      title: "Real-Time Stock Depletion & Warehouse Control",
      description: "Complete visibility across all stock items, batch numbers, reorder thresholds, and multi-location warehouse distribution.",
      bullets: [
        { label: "Automatic Reorder Prompts", text: "Receive notifications before key inventory lines hit critical low stock." },
        { label: "Batch & Serial Tracking", text: "Track products by expiration dates, warranty serials, or manufacturing lots." },
        { label: "Supplier Accounts Ledger", text: "Manage accounts payable, supplier credit terms, and purchase orders." },
        { label: "Stock Adjustment Audits", text: "Log wastage, damages, and physical stock-take variances with staff audit logs." }
      ],
      type: "generic-stock"
    },
    {
      moduleNumber: "MODULE 03 — MANAGEMENT ANALYTICS",
      title: "Executive Reports, Profit Margins & Staff Auditing",
      description: "Turn raw transaction logs into clear, actionable business intelligence. Monitor gross profit margins, top-selling items, and shift drawer reconciliations.",
      bullets: [
        { label: "Daily Shift Reconciliations", text: "Match physical cash in drawer against system totals to prevent cash leakage." },
        { label: "Profit & Loss Overview", text: "Calculate exact net profit after supplier costs, overheads, and discounts." },
        { label: "Staff Shift Tracking", text: "Monitor individual cashier performance, voided receipts, and discount approvals." },
        { label: "Exportable Statements", text: "One-click export to Excel, PDF, or direct sync with accounting packages." }
      ],
      type: "generic-analytics"
    },
    {
      moduleNumber: "MODULE 04 — CLIENT & DIGITAL PORTAL",
      title: "Customer Engagement, SMS Alerts & Digital Receipts",
      description: "Build lasting customer relationships with automated SMS order notifications, loyalty discount tiers, and digital e-receipt options.",
      bullets: [
        { label: "Automated SMS Updates", text: "Send instant branded SMS confirmations upon order placement and invoice generation." },
        { label: "Customer Loyalty Points", text: "Award points on every purchase redeemable for future discount vouchers." },
        { label: "Digital QR Receipts", text: "Allow customers to scan a QR code to view their digital tax receipt on mobile." },
        { label: "Customer Purchase History", text: "Review past purchases and credit balances instantly during customer checkout." }
      ],
      type: "generic-client"
    }
  ];
  const currentModules = localizeProductModules(
    p,
    expandProductWalkthrough(sourceProduct, baseModules),
    lang
  );

  const getProductAdvantages = (prod) => {
    const id = prod?.id?.toLowerCase() || '';
    if (id === 'mobixa') {
      return [
        'Complete end-to-end mobile shop & phone repair management in one platform',
        'User-friendly interface for cashiers, technicians, and store owners',
        'Cloud-ready with offline-first local database reliability',
        'Improves efficiency, IMEI tracking accuracy, and customer satisfaction',
        'TRCSL-ready compliance and data-driven dashboards for smarter decisions'
      ];
    }
    if (id === 'dineflow') {
      return [
        'Complete end-to-end restaurant, cafe & bar management in one platform',
        'User-friendly interface for waiters, kitchen staff, and managers',
        'Cloud-ready with high-speed offline POS hardware reliability',
        'Improves table turnover, KDS order routing, and customer satisfaction',
        'Real-time ingredient depletion and data-driven sales dashboards'
      ];
    }
    if (id === 'lankapos') {
      return [
        'Complete end-to-end supermarket, grocery & retail management in one platform',
        'User-friendly high-speed cashier barcode checkout interface',
        'Cloud-ready and scalable across multi-counter and multi-branch stores',
        'Improves counter throughput, stock replenishment, and customer satisfaction',
        'Sri Lanka VAT & SSCL ready with data-driven analytics for smarter decisions'
      ];
    }
    if (id === 'pharmacare') {
      return [
        'Complete end-to-end pharmacy & medical clinic inventory in one platform',
        'User-friendly interface for pharmacists, dispensers, and cashiers',
        'Cloud-ready with expiry batch tracking and NMRA compliance alerts',
        'Improves dispensing speed, prescription tracking, and patient satisfaction',
        'Real-time generic drug substitution and data-driven stock dashboards'
      ];
    }
    if (id === 'gymora') {
      return [
        'Complete end-to-end gym, fitness club & wellness center management in one platform',
        'User-friendly interface for trainers, front desk, and members',
        'Cloud-ready with RFID biometric turnstile access control integration',
        'Improves member retention, subscription renewal rates, and operational efficiency',
        'Automated WhatsApp payment alerts and data-driven attendance dashboards'
      ];
    }
    if (id === 'salon' || id.includes('salon')) {
      return [
        'Complete end-to-end salon management in one platform',
        'User-friendly interface for admins, staff, and customers',
        'Cloud-ready and scalable for growing salons',
        'Improves efficiency, revenue, and customer satisfaction',
        'SEO-friendly and data-driven dashboards for smarter decisions'
      ];
    }
    return [
      `Complete end-to-end ${prod?.name || 'business'} management in one platform`,
      'User-friendly interface for admins, staff, and customers',
      'Cloud-ready and scalable for growing businesses',
      'Improves operational efficiency, revenue, and customer satisfaction',
      'Data-driven dashboards and reports for smarter, faster decisions'
    ];
  };

  const productAdvantages = p.advantages?.length ? p.advantages : getProductAdvantages(p);

  return (
    <div className={`product-detail-page w-full pb-32 px-4 sm:px-8 lg:px-16 xl:px-20 transition-colors duration-300 ${
      isDark ? 'bg-[#070a16] text-white' : 'bg-[#f8fafc] text-brand-ink'
    }`}>
      
      {/* 1. Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-400 mb-8 max-w-7xl mx-auto">
        <a
          href="/"
          onClick={(event) => { if (isPlainClick(event) && onBackToHome) { event.preventDefault(); onBackToHome(); } }}
          className={`cursor-pointer transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-brand-link'}`}
        >
          {t('home')}
        </a>
        <span>/</span>
        <a
          href="/software-products"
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

            {/* Star Rating & Highlights */}
            <div className="product-overview-highlights flex flex-wrap items-center gap-6 mt-6 text-xs sm:text-sm">
              {p.reviewsCount !== 0 && (
                <div className="flex items-center text-amber-400 gap-1 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-brand-ink">{p.rating || 4.9}</span>
                  <span className="text-brand-muted">({p.reviewsCount || 84}+ {t('productVerifiedDeployments')})</span>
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
                onClick={() => onChoosePackage(p)}
                className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-brand-primary hover:bg-brand-link shadow-lg shadow-brand-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{t('productChoosePackage')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onRequestCustomize(p)}
                className="w-full py-3 px-5 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer border bg-white text-brand-ink border-brand-link hover:bg-brand-soft"
              >
                <Wrench className="w-3.5 h-3.5 text-brand-link" />
                <span>{t('productRequestCustomization')}</span>
              </button>
            </div>
          </div>

        </div>
      </div>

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
                {p.name} {p.name?.toLowerCase().includes('erp') || p.name?.toLowerCase().includes('pos') ? '' : 'ERP'}?
              </span>
            </h2>
          </div>

          {/* Right Column: 5 Advantages with Cyan/Blue CheckCircle2 Icons */}
          <div className="lg:col-span-7 space-y-4">
            {productAdvantages.map((adv, aIdx) => (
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

      <div className="product-more-details-cta flex justify-center mb-12 sm:mb-16">
        <MoreDetailsButton label={t('productMoreDetails')} walkthroughId={walkthroughId} />
      </div>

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
        {currentModules.map((mod, index) => {
          // Even index (0, 2): Text on Left, Browser Mockup on Right
          // Odd index (1, 3): Browser Mockup on Left, Text on Right
          const isReverse = index % 2 !== 0;

          return (
            <div 
              key={mod.moduleNumber}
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
                />
              </div>

            </div>
          );
        })}
      </div>

      <div className="product-more-details-cta flex justify-center mt-8 sm:mt-10">
        <MoreDetailsButton label={t('productMoreDetails')} walkthroughId={walkthroughId} />
      </div>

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
            onClick={() => onChoosePackage(p)}
            className="px-8 py-4 rounded-2xl font-bold text-sm text-white bg-brand-primary hover:bg-brand-link shadow-lg shadow-brand-primary/30 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <span>{t('productChooseYourPackage')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onRequestCustomize(p)}
            className={`px-7 py-4 rounded-2xl font-bold text-sm cursor-pointer transition-all hover:scale-105 active:scale-95 border ${
              isDark 
                ? 'bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800' 
                : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
            }`}
          >
            {t('productRequestCustomChanges')}
          </button>
        </div>
      </div>

    </div>
  );
}
