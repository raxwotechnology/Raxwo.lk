import { expandProductWalkthrough } from './productWalkthrough';

export function getDefaultProductModules(p) {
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
  return expandProductWalkthrough(p, baseModules);
}

export function getProductAdvantages(prod) {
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
}
