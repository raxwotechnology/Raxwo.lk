/*
 * Product-detail copy is kept outside the component so the shared page can
 * render catalog records from MongoDB, the in-memory catalog, or a future
 * admin-created record. Product records may also provide translations.si
 * (including a modules array); the catalog copy below is the reviewed
 * fallback for the products shipped with the site.
 */

const productTranslations = {
  mobixa: {
    subtitle: 'ජංගම දුරකථන වෙළඳසැල් ERP', category: 'සිල්ලර වෙළඳාම', badge: 'සිල්ලර වෙළඳාම',
    tagline: 'අලෙවිය, තොග, උපාංග සහ සේවා කාර්යයන් එකම ස්ථානයක කළමනාකරණය කරන්න.',
    fullDescription: 'ජංගම දුරකථන අලෙවිය, උපාංග, අලුත්වැඩියා, තොග සහ පාරිභෝගික සේවා සඳහා සම්පූර්ණ හා භාවිතයට පහසු පද්ධතියකි.',
    features: ['ජංගම දුරකථන IMEI ලුහුබැඳීම සහ barcode scanning', 'අලුත්වැඩියා job cards සහ technician commissions', 'උපාංග තොග අඩු කිරීම සහ warranty serials', 'අලුත්වැඩියාව අවසන් වූ විට පාරිභෝගික SMS alerts'],
    audience: ['ජංගම දුරකථන වෙළඳසැල් හිමියන්', 'ජංගම උපාංග වෙළඳසැල්', 'Smartphone repair සහ service centers'],
    advantages: ['ජංගම වෙළඳසැල සහ phone repair කළමනාකරණය එකම platform එකකින් ආරම්භයේ සිට අවසානය දක්වා සිදු කරයි', 'Cashiers, technicians සහ store owners සඳහා භාවිතයට පහසු interface එකක්', 'Offline-first local database විශ්වාසනීයත්වය සමඟ cloud-ready පද්ධතියක්', 'කාර්යක්ෂමතාව, IMEI tracking නිරවද්‍යතාව සහ පාරිභෝගික තෘප්තිය වැඩි කරයි', 'TRCSL සඳහා සූදානම් compliance සහ දත්ත මත පදනම් වූ dashboards'],
    walkthrough: [
      ['වගකීම් සහ serial සෙවීම', 'checkout වෙලාවේ සටහන් කළ serial තොරතුරු මඟින් handset එක එහි අලෙවිය සහ warranty එකට සම්බන්ධ කරන්න.', ['IMEI scan', 'Warranty කාලය', 'Thermal invoice']],
      ['අලුත්වැඩියා භාරගැනීමේ දැනුම්දීම්', 'repair job එකේ තත්ත්වය අනුගමනය කර device එක ලබාගැනීමට සූදානම් වූ විට SMS මඟින් පාරිභෝගිකයාට දන්වන්න.', ['Repair job card', 'ලබාගැනීමට සූදානම්', 'Customer SMS']]
    ]
  },
  gymora: {
    subtitle: 'ජිම් කළමනාකරණ ERP', category: 'ව්‍යාපාරික සේවා', badge: 'ව්‍යාපාරික සේවා',
    tagline: 'සාමාජිකත්ව, ගෙවීම්, පුහුණුකරුවන්, පැමිණීම සහ වාර්තා සරල කරන්න.',
    fullDescription: 'Biometric RFID check-in, subscription plans, trainer schedules සහ POS supplement counter එකක් සහිත fitness center සඳහා සියල්ලෙන්ම සමන්විත platform එකකි.',
    features: ['Biometric fingerprint සහ RFID gate access', 'මාසික සහ වාර්ෂික recurring membership billing', 'Personal trainer booking සහ commissions', 'Supplement shake bar POS billing'],
    audience: ['ජිම් සහ fitness centers', 'CrossFit boxes සහ studios', 'ක්‍රීඩා සමාජ'],
    advantages: ['ජිම්, fitness club සහ wellness center කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Trainers, front desk සහ members සඳහා භාවිතයට පහසු interface එකක්', 'RFID biometric turnstile access control integration සමඟ cloud-ready පද්ධතියක්', 'සාමාජික රඳවාගැනීම, subscription renewal සහ මෙහෙයුම් කාර්යක්ෂමතාව වැඩි කරයි', 'ස්වයංක්‍රීය WhatsApp payment alerts සහ attendance dashboards'],
    walkthrough: [
      ['සාමාජික renewals සහ pauses', 'front desk එකෙන් renewals, reminders සහ membership freezes කළමනාකරණය කරන්න.', ['Renewal reminders', 'Membership freeze', 'Payment receipts']],
      ['Workout සහ progress tracking', 'සාමාජික මිනුම් සටහන් කර progress milestones සමඟ workout routines පරීක්ෂා කරන්න.', ['Body measurements', 'Milestone charts', 'Digital workout cards']]
    ]
  },
  exxplan: {
    subtitle: 'සිල්ලර සහ Grocery ERP', category: 'සිල්ලර වෙළඳාම', badge: 'සිල්ලර වෙළඳාම',
    tagline: 'කාර්යබහුල වෙළඳසැල් සඳහා වේගවත් POS, තොග, suppliers, අලෙවි සහ reporting මෙවලම්.',
    fullDescription: 'අතිවේගී barcode scanning, weigh-scale electronic integration, counters කිහිපයක cash registers සහ ස්වයංක්‍රීය supplier reorder prompts සහිත පද්ධතියකි.',
    features: ['Fractional weight barcode scale reading', 'තත්පර 0.5ක වේගයෙන් barcode bill checkout', 'ස්වයංක්‍රීය supplier purchase order generation', 'දෛනික shift closing සහ drawer reconciliation'],
    audience: ['Supermarkets සහ grocery stores', 'Departmental stores', 'Retail marts සහ boutiques'],
    advantages: ['Supermarket, grocery සහ retail කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Cashiers සඳහා භාවිතයට පහසු high-speed barcode checkout interface එකක්', 'Counters සහ branches කිහිපයකට පුළුල් කළ හැකි cloud-ready පද්ධතියක්', 'Counter throughput, stock replenishment සහ පාරිභෝගික තෘප්තිය වැඩි කරයි', 'දත්ත මත පදනම් වූ analytics සමඟ Sri Lanka VAT සහ SSCL සඳහා සූදානම්'],
    walkthrough: [['Scales සහ barcode checkout', 'බර අනුව අලෙවි කරන භාණ්ඩ සහ barcode checkout එක වේගයෙන් කළමනාකරණය කරන්න.', ['Scale reading', 'Barcode bill', 'Checkout']], ['Supplier orders සහ till closing', 'අඩු තොග භාණ්ඩ සඳහා supplier order පරීක්ෂා කර shift එක අවසන් කරන්න.', ['Supplier order', 'Low stock', 'Till closing']]]
  },
  dineflow: {
    subtitle: 'Restaurant සහ Cafe ERP', category: 'ආගන්තුක සත්කාරය', badge: 'ආගන්තුක සත්කාරය',
    tagline: 'මේස කළමනාකරණය, Kitchen Display (KDS), bills බෙදීම සහ food costing.',
    fullDescription: 'Floor table plan live ordering screen, kitchen order tickets (KOT), recipe ingredient deductions සහ courier orders consolidation සහිත පද්ධතියකි.',
    features: ['දෘශ්‍ය floor table plan සහ seat ordering', 'Kitchen Display System (KDS) සහ kitchen printers', 'Recipe සහ raw ingredient inventory depletion', 'Delivery aggregator consolidated billing'],
    audience: ['Fine dining සහ family restaurants', 'Cafes සහ bakeries', 'Pubs සහ bars'],
    advantages: ['Restaurant, cafe සහ bar කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Waiters, kitchen staff සහ managers සඳහා භාවිතයට පහසු interface එකක්', 'High-speed offline POS hardware reliability සමඟ cloud-ready පද්ධතියක්', 'Table turnover, KDS order routing සහ පාරිභෝගික තෘප්තිය වැඩි කරයි', 'Real-time ingredient depletion සහ දත්ත මත පදනම් වූ sales dashboards'],
    walkthrough: [['Recipe සහ ingredient stock', 'ඇණවුම් ලැබෙන විට dishes සඳහා භාවිත වන raw ingredients අනුගමනය කරන්න.', ['Recipe ingredients', 'Order quantities', 'Ingredient stock deduction']], ['Delivery order consolidation', 'Delivery aggregators වෙතින් orders සහ billing එකම view එකකට ගෙන එන්න.', ['Delivery orders', 'Aggregator billing', 'Consolidated totals']]]
  },
  pharmacare: {
    subtitle: 'Pharmacy සහ Clinic ERP', category: 'සෞඛ්‍ය සේවා', badge: 'සෞඛ්‍ය සේවා', tagline: 'Drug dosage notes, batch expiry alerts සහ NMRA compliance tracking.',
    fullDescription: 'රජයේ සෞඛ්‍ය අධිකාරී අනුකූල drug registry, generic alternative search, doctor prescription history සහ expiry ආසන්න alerts සහිත පද්ධතියකි.',
    features: ['Generic drug lookup සහ active molecule match', 'දින 30/60/90කට පෙර expiry warning', 'Doctor prescription scans සහ patient history', 'NMRA audit formatted reporting'],
    audience: ['Pharmacies සහ dispensaries', 'Medical clinics', 'ආයුර්වේද ඖෂධ වෙළඳසැල්'],
    advantages: ['Pharmacy සහ medical clinic inventory කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Pharmacists, dispensers සහ cashiers සඳහා භාවිතයට පහසු interface එකක්', 'Expiry batch tracking සහ NMRA compliance alerts සමඟ cloud-ready පද්ධතියක්', 'Dispensing වේගය, prescription tracking සහ patient satisfaction වැඩි කරයි', 'Generic drug substitution සහ දත්ත මත පදනම් වූ stock dashboards'],
    walkthrough: [['Medicine lookup සහ expiry', 'Active ingredient අනුව ඖෂධ සොයා matching batch එකේ expiry පරීක්ෂා කරන්න.', ['Medicine lookup', 'Batch expiry', 'Warning']], ['Prescriptions සහ audit reports', 'සුරැකි prescription scan එක විවෘත කර audit report එක පරීක්ෂා කරන්න.', ['Prescription scan', 'Patient history', 'Audit report']]]
  },
  buildtrack: {
    subtitle: 'Hardware සහ Construction ERP', category: 'ඉදිකිරීම්', badge: 'ඉදිකිරීම්', tagline: 'Fractional units (meters, kg, bundles), contractor credit සහ transport billing.',
    fullDescription: 'Cement, sand, paint සහ steel rods සඳහා මිනුම් ඒකක කිහිපයක්, contractor running credit accounts සහ lorry delivery tracking සහිත පද්ධතියකි.',
    features: ['මිනුම් ඒකක කිහිපයක් (Feet, Meter, Tonne)', 'Contractor credit accounts සහ payment milestones', 'Lorry delivery tracking සහ unloading slips', 'Paint tinting formulas සහ base stock deduction'],
    audience: ['Hardware stores', 'Construction material suppliers', 'Paint dealers'],
    advantages: ['Hardware සහ construction material කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Sales staff සහ store owners සඳහා භාවිතයට පහසු interface එකක්', 'Credit accounts සහ delivery tracking සමඟ cloud-ready පද්ධතියක්', 'Stock accuracy, contractor billing සහ delivery visibility වැඩි කරයි', 'දත්ත මත පදනම් වූ reports සමඟ material operations සරල කරයි'],
    walkthrough: [['Materials සහ contractor accounts', 'Materials අලෙවි කර contractor credit account එකට ගනුදෙනුව සටහන් කරන්න.', ['Material sale', 'Credit account', 'Payment milestone']], ['Deliveries සහ paint tinting', 'Tint formula යොදා delivery සඳහා සකස් කළ material සටහන් කරන්න.', ['Tint formula', 'Base stock', 'Delivery tracking']]]
  },
  eduportal: {
    subtitle: 'Academy සහ School ERP', category: 'අධ්‍යාපනය', badge: 'අධ්‍යාපනය', tagline: 'Student admissions, class card attendance, fees ledger සහ parent SMS.',
    fullDescription: 'Barcode ID card මඟින් student attendance, මාසික tuition fee arrears, ස්වයංක්‍රීය parent SMS alerts සහ report card generation සහිත පද්ධතියකි.',
    features: ['Barcode ID card student attendance tapping', 'මාසික tuition fee receipts සහ arrears reports', 'Exam mark sheets සහ report card generation', 'Parent communication portal සහ automatic SMS alerts'],
    audience: ['Tuition institutes', 'Private schools සහ academies', 'Vocational training colleges'],
    advantages: ['Academy සහ school කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Teachers, admins සහ parents සඳහා භාවිතයට පහසු interface එකක්', 'Attendance, fees සහ communication සඳහා cloud-ready පද්ධතියක්', 'Student records, fee collection සහ parent communication කාර්යක්ෂම කරයි', 'දත්ත මත පදනම් වූ academic reports සහ dashboards ලබා දෙයි'],
    walkthrough: [['Attendance සහ tuition', 'Student card scan කර fee record එකෙන් ගෙවිය යුතු මුදල බලන්න.', ['Student card', 'Attendance', 'Tuition balance']], ['Report cards සහ parent updates', 'ලකුණු ඇතුළත් කර report card එක සකසා parent portal එකට යවන්න.', ['Exam marks', 'Report card', 'Parent portal']]]
  },
  swiftlogix: {
    subtitle: 'Transport සහ Fleet ERP', category: 'ප්‍රවාහනය', badge: 'ප්‍රවාහනය', tagline: 'Vehicle dispatch, fuel monitoring, driver shifts සහ route GPS.',
    fullDescription: 'Logistics, van sales, freight trip planning, fuel consumption tracking සහ vehicle maintenance records සඳහා සම්පූර්ණ පද්ධතියකි.',
    features: ['Vehicle trip dispatch සහ waybill logs', 'Fuel consumption සහ mileage audit', 'Driver overtime සහ trip allowances', 'Service සහ revenue license renewal alerts'],
    audience: ['Van sales distributors', 'Logistics සහ transport companies', 'Courier fleets'],
    advantages: ['Transport සහ fleet කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Dispatchers, drivers සහ managers සඳහා භාවිතයට පහසු interface එකක්', 'Route, fuel සහ maintenance records සමඟ cloud-ready පද්ධතියක්', 'Trip planning, fuel control සහ fleet uptime වැඩි කරයි', 'දත්ත මත පදනම් වූ route සහ revenue dashboards ලබා දෙයි'],
    walkthrough: [['Dispatch සහ fuel tracking', 'Truck එක assign කර waybill නිකුත් කර fuel record එක සටහන් කරන්න.', ['Trip dispatch', 'Waybill', 'Fuel record']], ['Driver allowances සහ renewals', 'Overtime සටහන් කර vehicle renewal alert එක පරීක්ෂා කරන්න.', ['Overtime', 'Trip allowance', 'Renewal alert']]]
  },
  'manufacturing-erp': {
    subtitle: 'කාර්මික නිෂ්පාදන ERP', category: 'නිෂ්පාදනය', badge: 'Enterprise', tagline: 'Bill of materials (BOM), production cycles, work orders සහ scrap auditing.',
    fullDescription: 'BOM, production cycles, work orders සහ scrap auditing කළමනාකරණය කරන නිෂ්පාදන මෙහෙයුම් පද්ධතියකි.',
    features: ['Multi-level Bill of Materials (BOM)', 'Assembly line work orders සහ worker tracking', 'Raw materials procurement planning (MRP)', 'Quality assurance සහ batch inspection records'],
    audience: ['නිෂ්පාදන කර්මාන්තශාලා', 'Assembly සහ processing plants', 'Industrial operations teams'],
    advantages: ['නිෂ්පාදන සැලසුම්කරණය සහ shop-floor මෙහෙයුම් එකම platform එකකින් සිදු කරයි', 'Production planners, supervisors සහ finance teams සඳහා පහසු interface එකක්', 'BOM, MRP සහ quality records සමඟ cloud-ready පද්ධතියක්', 'Work orders, material usage සහ quality control වැඩි දියුණු කරයි', 'Batch-level reports සහ දත්ත මත පදනම් වූ නිෂ්පාදන dashboards ලබා දෙයි'],
    walkthrough: [['Production planning සහ work orders', 'BOM එකෙන් assembly work order එකක් සකසා production line එකට යවන්න.', ['BOM', 'Work order', 'Production line']], ['Materials planning සහ quality checks', 'නිෂ්පාදන batch එකේ inspection results සටහන් කරන්න.', ['MRP', 'Batch inspection', 'Quality record']]]
  },
  'garment-apparel': {
    subtitle: 'ඇඟලුම් සහ Fashion ERP', category: 'රෙදිපිළි සහ ඇඟලුම්', badge: 'Pro', tagline: 'Size/color matrices, cutting orders, fabric wastage සහ CMT job tracking.',
    fullDescription: 'Size සහ colour matrices, cutting orders, fabric wastage සහ CMT jobs සම්බන්ධ garment production කළමනාකරණය කරන පද්ධතියකි.',
    features: ['Size, colour සහ style matrix inventory', 'Subcontractor CMT tracking සහ billings', 'GSM සහ yield calculations සහිත fabric roll stock', 'Barcode swing tag printing'],
    audience: ['Clothing boutiques', 'Textile showrooms', 'Garment manufacturers'],
    advantages: ['Garment සහ fashion operations එකම platform එකකින් කළමනාකරණය කරයි', 'Designers, production staff සහ store teams සඳහා පහසු interface එකක්', 'Style variants සහ subcontracting සමඟ cloud-ready පද්ධතියක්', 'Fabric usage, CMT billing සහ stock accuracy වැඩි කරයි', 'දත්ත මත පදනම් වූ production සහ sales reports ලබා දෙයි'],
    walkthrough: [['Style inventory සහ subcontracting', 'Style variant එක සහ quantity එක subcontract job එකකට සටහන් කරන්න.', ['Style variant', 'Quantity', 'CMT billing']], ['Fabric stock සහ swing tags', 'Fabric yield පරීක්ෂා කර barcode swing tags මුද්‍රණය කරන්න.', ['Fabric roll', 'GSM yield', 'Barcode tag']]]
  },
  'auto-spare-parts': {
    subtitle: 'Auto සහ Spares ERP', category: 'මෝටර් රථ', badge: 'High Demand', tagline: 'OEM part number cross-reference, job cards සහ mechanic commissions.',
    fullDescription: 'OEM part cross-reference, workshop job cards, mechanic commissions සහ vehicle service history සඳහා සම්පූර්ණ පද්ධතියකි.',
    features: ['Part numbers සහ interchangeable parts lookup', 'Workshop service job cards සහ inspection checklist', 'Technician labor time tracking සහ commissions', 'Chassis/reg number අනුව vehicle service history'],
    audience: ['Auto repair workshops', 'Motorcycle service centers', 'Automobile spare parts dealers'],
    advantages: ['Auto workshop සහ spare parts කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Service advisors, mechanics සහ store staff සඳහා පහසු interface එකක්', 'OEM lookup සහ workshop history සමඟ cloud-ready පද්ධතියක්', 'Parts accuracy, job completion සහ technician billing වැඩි කරයි', 'Service history සහ දත්ත මත පදනම් වූ workshop reports ලබා දෙයි'],
    walkthrough: [['Parts lookup සහ workshop jobs', 'Compatible part සොයා selected part එක workshop job එකට එක් කරන්න.', ['Part number', 'Vehicle', 'Job card']], ['Technician time සහ service history', 'Technician labour සටහන් කර vehicle service history විවෘත කරන්න.', ['Labour time', 'Job card', 'Service history']]]
  },
  'hotel-resort-pms': {
    subtitle: 'Hotel සහ Resort PMS', category: 'ආගන්තුක සත්කාරය', badge: 'Popular', tagline: 'Room booking engine, check-in/out, housekeeping සහ guest folios.',
    fullDescription: 'Front desk room calendar, direct guest check-in/out, housekeeping status, minibar charging සහ consolidated checkout invoice සහිත PMS එකකි.',
    features: ['Interactive front desk room calendar', 'Live housekeeping cleaning status toggle', 'Restaurant/spa වෙතින් direct room folio charging', 'Guest passport scan record සහ police report export'],
    audience: ['Boutique hotels සහ villas', 'Guest houses සහ resorts', 'Apartment rentals'],
    advantages: ['Hotel සහ resort operations එකම PMS platform එකකින් කළමනාකරණය කරයි', 'Front desk, housekeeping සහ managers සඳහා පහසු interface එකක්', 'Bookings, room charges සහ guest records සමඟ cloud-ready පද්ධතියක්', 'Room occupancy, housekeeping සහ checkout වේගය වැඩි කරයි', 'දත්ත මත පදනම් වූ occupancy සහ revenue reports ලබා දෙයි'],
    walkthrough: [['Reservations සහ direct bookings', 'Direct booking widget එකෙන් available room එකක් තෝරන්න.', ['Reservation', 'Room calendar', 'Direct booking']], ['Housekeeping සහ room charges', 'Restaurant bill එක guest room එකට post කර checkout එකට සූදානම් කරන්න.', ['Room status', 'Restaurant charge', 'Guest folio']]]
  },
  'hardware-construction': {
    subtitle: 'Hardware සහ Paint ERP', category: 'ඉදිකිරීම් සහ Hardware', badge: 'Reliable', tagline: 'Fractional units (meters, kg, bundles), contractor credit සහ transport billing.',
    fullDescription: 'Hardware සහ paint වෙළඳසැල් සඳහා මිනුම් ඒකක, contractor credit, paint tinting සහ delivery tracking එකට කළමනාකරණය කරන පද්ධතියකි.',
    features: ['මිනුම් ඒකක කිහිපයක් (Feet, Meter, Tonne)', 'Contractor credit accounts සහ payment milestones', 'Lorry delivery tracking සහ unloading slips', 'Paint tinting formulas සහ base stock deduction'],
    audience: ['Hardware stores', 'Construction material suppliers', 'Paint dealers'],
    advantages: ['Hardware, paint සහ construction sales එකම platform එකකින් සිදු කරයි', 'Counter staff සහ contractors සඳහා භාවිතයට පහසු interface එකක්', 'Credit, tinting සහ delivery සමඟ cloud-ready පද්ධතියක්', 'Material stock, contractor accounts සහ deliveries පාලනය කරයි', 'දත්ත මත පදනම් වූ sales සහ stock reports ලබා දෙයි'],
    walkthrough: [['Materials සහ contractor accounts', 'Material sale එක contractor credit account එකට සටහන් කරන්න.', ['Material sale', 'Credit account', 'Milestone']], ['Deliveries සහ paint tinting', 'Paint tint formula එක යොදා delivery එක track කරන්න.', ['Tint formula', 'Base stock', 'Delivery']]]
  },
  'microfinance-leasing': {
    subtitle: 'Micro-Finance සහ Leasing ERP', category: 'මූල්‍ය සේවා', badge: 'Enterprise', tagline: 'Loan installment schedules, collector mobile app සහ penalty calculations.',
    fullDescription: 'Field collection agent Android integration, daily loan installment schedules, automated penalty interest calculations සහ defaulter tracking සහිත පද්ධතියකි.',
    features: ['Daily/weekly/monthly installment schedules', 'Field recovery collector Android app', 'Automated late penalty සහ interest calculations', 'Guarantor සහ collateral document vaults'],
    audience: ['Microfinance companies', 'Money lending institutions', 'Leasing agents'],
    advantages: ['Microfinance සහ leasing operations එකම platform එකකින් කළමනාකරණය කරයි', 'Collectors, officers සහ managers සඳහා පහසු interface එකක්', 'Mobile collections සහ automated calculations සමඟ cloud-ready පද්ධතියක්', 'Installment collection, arrears tracking සහ document control වැඩි කරයි', 'දත්ත මත පදනම් වූ portfolio සහ collection reports ලබා දෙයි'],
    walkthrough: [['Installments සහ field collections', 'Collector app එකෙන් payment එක සටහන් කරන්න.', ['Installment', 'Collection', 'Payment receipt']], ['Interest සහ collateral records', 'Account එක විවෘත කර calculated charges සහ collateral documents පරීක්ෂා කරන්න.', ['Interest', 'Overdue charge', 'Collateral']]]
  },
  'salon-spa-erp': {
    subtitle: 'Salon සහ Spa ERP', category: 'රූපලාවණ්‍ය සහ Wellness', badge: 'Best Value', tagline: 'Stylist appointment calendar, commission splits සහ membership packages.',
    fullDescription: 'Stylist appointments, commission splits, membership packages, treatment notes සහ client records එකට කළමනාකරණය කරන පද්ධතියකි.',
    features: ['Appointment scheduling සහ SMS reminders', 'Therapist commission සහ tips calculation', 'Client treatment notes සහ before/after gallery', 'Gift vouchers සහ prepaid packages'],
    audience: ['Hair සහ beauty salons', 'Day spas සහ wellness centers', 'Barber shops'],
    advantages: ['Salon සහ spa operations එකම platform එකකින් සිදු කරයි', 'Stylists, therapists සහ reception staff සඳහා පහසු interface එකක්', 'Appointments, packages සහ client records සමඟ cloud-ready පද්ධතියක්', 'Bookings, commissions සහ repeat visits කාර්යක්ෂම කරයි', 'දත්ත මත පදනම් වූ revenue සහ staff reports ලබා දෙයි'],
    walkthrough: [['Appointments සහ staff commissions', 'Available time එකක් තෝරා appointment එක confirm කරන්න.', ['Appointment', 'Stylist', 'Commission']], ['Treatment records සහ gift packages', 'Prepaid session එක apply කර treatment notes සුරකින්න.', ['Treatment', 'Package', 'Client notes']]]
  },
  'school-institute': {
    subtitle: 'Academy සහ School ERP', category: 'අධ්‍යාපනය', badge: 'Popular', tagline: 'Student admissions, class card attendance, fees ledger සහ parent SMS.',
    fullDescription: 'Student attendance, tuition fee arrears, parent communication සහ report card generation සඳහා academy සහ school පද්ධතියකි.',
    features: ['Barcode ID card student attendance tapping', 'මාසික tuition fee receipts සහ arrears reports', 'Exam mark sheets සහ report card generation', 'Parent communication portal සහ automatic SMS alerts'],
    audience: ['Tuition institutes', 'Private schools සහ academies', 'Vocational training colleges'],
    advantages: ['School සහ institute කළමනාකරණය එකම platform එකකින් සිදු කරයි', 'Teachers, admins සහ parents සඳහා පහසු interface එකක්', 'Attendance, fees සහ parent messaging සඳහා cloud-ready පද්ධතියක්', 'Student records, fee collection සහ reports කාර්යක්ෂම කරයි', 'දත්ත මත පදනම් වූ academic dashboards ලබා දෙයි'],
    walkthrough: [['Attendance සහ tuition', 'Student card scan කර tuition balance එක පරීක්ෂා කරන්න.', ['Attendance', 'Student card', 'Tuition']], ['Report cards සහ parent updates', 'Term marks ඇතුළත් කර report card එක සකස් කරන්න.', ['Term report', 'Exam marks', 'Parent portal']]]
  },
  'realestate-rental': {
    subtitle: 'Real Estate ERP', category: 'නිශ්චල දේපළ', badge: 'Modern', tagline: 'Tenant lease agreements, rent arrears, maintenance tickets සහ utility splits.',
    fullDescription: 'Tenant leases, rent invoices, maintenance tickets, utility readings සහ landlord statements සඳහා දේපළ කළමනාකරණ පද්ධතියකි.',
    features: ['Lease agreement digital signing සහ expiry alerts', 'ස්වයංක්‍රීය මාසික rent invoice emailing', 'Electricity සහ water meter reading distribution', 'Landlord payout statements සහ expense logs'],
    audience: ['Property managers', 'Apartment සහ rental owners', 'Real estate agencies'],
    advantages: ['Rental property operations එකම platform එකකින් කළමනාකරණය කරයි', 'Landlords, tenants සහ property managers සඳහා පහසු interface එකක්', 'Leases, rent සහ utilities සමඟ cloud-ready පද්ධතියක්', 'Rent collection, maintenance සහ landlord reporting සරල කරයි', 'දත්ත මත පදනම් වූ property සහ cash-flow reports ලබා දෙයි'],
    walkthrough: [['Lease agreements සහ rent invoices', 'Active lease එක පරීක්ෂා කර මාසික rent invoice එක සකස් කරන්න.', ['Lease', 'Rent invoice', 'Expiry alert']], ['Utilities සහ landlord statements', 'නව meter reading ඇතුළත් කර landlord statement එක පරීක්ෂා කරන්න.', ['Meter reading', 'Utility usage', 'Statement']]]
  },
  'warehouse-3pl': {
    subtitle: 'Warehouse Management', category: 'තොග සහ Logistics', badge: 'Advanced', tagline: 'Pallet racking, bin locations, pick & pack dispatch සහ courier integration.',
    fullDescription: 'Pallet racks, bin locations, barcode picking, waybills, returns සහ courier integration සඳහා warehouse management පද්ධතියකි.',
    features: ['Bin/aisle/shelf 3D location indexing', 'Wave picking සහ barcode hand scanner app', 'Waybill generation සහ tracking numbers', 'Damaged goods සහ return merchandise logs'],
    audience: ['Wholesale distributors', 'Import සහ export warehouses', 'Central dispatch distribution centers'],
    advantages: ['Warehouse සහ 3PL distribution මෙහෙයුම් එකම platform එකකින් සිදු කරයි', 'Warehouse staff, dispatchers සහ managers සඳහා පහසු interface එකක්', 'Locations, picking සහ courier integrations සමඟ cloud-ready පද්ධතියක්', 'Pick accuracy, dispatch speed සහ stock visibility වැඩි කරයි', 'දත්ත මත පදනම් වූ warehouse සහ delivery reports ලබා දෙයි'],
    walkthrough: [['Warehouse locations සහ picking', 'Picking list අනුගමනය කර item එක එහි location එකේදී scan කරන්න.', ['Aisle', 'Shelf', 'Pick quantity']], ['Waybills සහ returns', 'Waybill එක සොයා damaged return එක සටහන් කරන්න.', ['Waybill', 'Return', 'Damage log']]]
  }
};

const commonModules = {
  'generic-pos': { moduleNumber: 'මොඩියුලය 01 — මූලික මෙහෙයුම්', title: product => `${product.name} සඳහා වේගවත් POS සහ ගනුදෙනු එන්ජිම`, description: product => `${product.subtitle || 'ව්‍යාපාරික මෙහෙයුම්'} සඳහා නිර්මාණය කළ වේගවත් billing පද්ධතියකි. Barcode scanning, ගෙවීම් ක්‍රම කිහිපයක් සහ Sri Lankan VAT සහ SSCL standards සඳහා සහාය ලබා දෙයි.`, bullets: [['වේගවත් billing', 'Keyboard shortcuts සහ touchscreen optimization සමඟ තත්පර 2කට අඩු කාලයකින් checkout සම්පූර්ණ කරන්න.'], ['බදු අනුකූලතාව', 'RAMIS formatted receipts සහ reports සමඟ VAT සහ SSCL ස්වයංක්‍රීයව ගණනය කරන්න.'], ['Offline-first engine', 'Internet සම්බන්ධතාව නැති වුවද billing කර නැවත සම්බන්ධ වූ විට cloud sync කරන්න.'], ['Hardware plug & play', 'ESC/POS thermal printers, cash drawers සහ barcode readers සමඟ සරල integration එකක්.']] },
  'generic-stock': { moduleNumber: 'මොඩියුලය 02 — තොග සහ ගබඩා', title: 'Real-time තොග අඩු කිරීම සහ ගබඩා පාලනය', description: 'සියලු stock items, batch numbers, reorder thresholds සහ locations කිහිපයක warehouse distribution පිළිබඳ සම්පූර්ණ දෘශ්‍යතාවක් ලබා දෙයි.', bullets: [['ස්වයංක්‍රීය reorder prompts', 'ප්‍රධාන inventory items critical low stock මට්ටමට පැමිණීමට පෙර දැනුම්දීම් ලබා ගන්න.'], ['Batch සහ serial tracking', 'Expiry dates, warranty serials හෝ manufacturing lots අනුව products අනුගමනය කරන්න.'], ['Supplier accounts ledger', 'Accounts payable, supplier credit terms සහ purchase orders කළමනාකරණය කරන්න.'], ['Stock adjustment audits', 'Wastage, damages සහ stock-take වෙනස්කම් staff audit logs සමඟ සටහන් කරන්න.']] },
  'generic-analytics': { moduleNumber: 'මොඩියුලය 03 — කළමනාකරණ analytics', title: 'Executive reports, profit margins සහ staff auditing', description: 'Raw transaction logs පැහැදිලි business intelligence බවට පත් කර gross profit, top-selling items සහ shift drawer reconciliation අධීක්ෂණය කරන්න.', bullets: [['දෛනික shift reconciliation', 'Cash leakage වැළැක්වීමට drawer එකේ physical cash සහ system totals සසඳන්න.'], ['Profit සහ loss overview', 'Supplier costs, overheads සහ discounts පසු නිවැරදි net profit ගණනය කරන්න.'], ['Staff shift tracking', 'එක් එක් cashier ගේ performance, voided receipts සහ discount approvals අධීක්ෂණය කරන්න.'], ['Export කළ හැකි statements', 'Excel, PDF හෝ accounting packages වෙත one-click export කරන්න.']] },
  'generic-client': { moduleNumber: 'මොඩියුලය 04 — පාරිභෝගික සහ digital portal', title: 'Customer engagement, SMS alerts සහ digital receipts', description: 'Automated SMS order notifications, loyalty tiers සහ digital e-receipts මඟින් පාරිභෝගික සබඳතා දිගුකාලීනව ගොඩනඟන්න.', bullets: [['ස්වයංක්‍රීය SMS updates', 'Order එකක් සහ invoice එකක් සෑදූ විට branded SMS confirmation වහාම යවන්න.'], ['Customer loyalty points', 'අනාගත discount vouchers සඳහා සෑම purchase එකකටම redeem කළ හැකි points ලබා දෙන්න.'], ['Digital QR receipts', 'Mobile එකෙන් digital tax receipt බලීමට පාරිභෝගිකයාට QR code එක scan කිරීමට ඉඩ දෙන්න.'], ['Customer purchase history', 'Checkout කරන විට පැරණි purchases සහ credit balances වහාම බලන්න.']] }
};

const typedModules = {
  'pos-terminal': { moduleNumber: 'මොඩියුලය 01 — order billing', title: 'වේගවත් touch POS terminal සහ order modes', description: 'Dinner rush වේලාවල උපරිම වේගය සඳහා නිර්මාණය කර ඇත. Counter staff හට Dine-In, Takeaway සහ Delivery orders අතර ඉක්මනින් මාරු වී rapid bill settlement සිදු කළ හැක.', bullets: [['Multi-mode dining', 'Table assignment සහිත Dine-in, Quick Takeaway counter billing හෝ Phone Delivery order එක tap එකකින් තෝරන්න.'], ['Cooking modifiers සහ notes', 'Less Spicy, No Cheese හෝ Extra Gravy වැනි customer requests kitchen tickets වෙත එක් කරන්න.'], ['Course sequencing', 'Starters, Main Courses සහ Desserts සම්බන්ධිත rounds ලෙස යවන්න.'], ['Flexible bill splitting', 'Items අනුව හෝ diners අතර සමානව bill බෙදා Cash/Card tenders භාරගන්න.']] },
  'table-layout': { moduleNumber: 'මොඩියුලය 02 — dining room floor', title: 'Interactive table layout සහ waiter tablet panel', description: 'Dining area එක පිළිබඳ සම්පූර්ණ දෘශ්‍ය පාලනයක් ලබා දෙයි. Color-coded layouts මඟින් live dining progress පෙන්වන අතර waiters හට tableside orders ඇතුළත් කළ හැක.', bullets: [['Color-coded table status', 'Available, Occupied, Bill Printed සහ Cleaning තත්ත්ව real-time ලෙස බලන්න.'], ['Table merging සහ shifting', 'විශාල කණ්ඩායම් සඳහා tables merge කර guests මාරු වූ විට bills සරලව transfer කරන්න.'], ['Tableside waiter tablets', 'Android/iPad tablets මඟින් orders ගෙන kitchen එකට wireless ලෙස යවන්න.'], ['Covers සහ seating analytics', 'Table එකකට guest count අනුගමනය කර turn rate සහ revenue per seat විශ්ලේෂණය කරන්න.']] },
  'kds-screen': { moduleNumber: 'මොඩියුලය 03 — kitchen automation', title: 'Kitchen Display System (KDS) සහ automated KOT printing', description: 'Front-of-house staff kitchen chefs සමඟ සෘජුව සම්බන්ධ කරයි. POS හෝ waiter tablet orders designated prep stations වෙත route වී KOT printers හෝ KDS screens මත පෙන්වයි.', bullets: [['Multi-station routing', 'Steaks Grill station වෙතත්, fries Fryer station වෙතත්, cocktails Bar වෙතත් ස්වයංක්‍රීයව යවන්න.'], ['Digital kitchen screen (KDS)', 'Chefs හට prep timers සහ delay warnings සමඟ incoming orders බලන්න.'], ['Automated KOT printing', 'Table number, waiter name, timestamp සහ cooking notes සහිත thermal KOT tickets මුද්‍රණය කරන්න.'], ['Order ready bumping', 'Dish එක ready ලෙස mark කර front-of-house runners වෙත notification යවන්න.']] },
  'qr-menu': { moduleNumber: 'මොඩියුලය 04 — contactless dining', title: 'Guest mobile සඳහා contactless digital QR menu', description: 'නවීන contactless dining අත්දැකීමක් ලබා දෙයි. Guests හට tabletop QR codes scan කර live food menus, dish photos, dietary badges, allergens සහ translations බලන්න පුළුවන.', bullets: [['Instant smartphone access', 'Mobile app download කිරීමකින් තොරව table QR code එක scan කර menu එක විවෘත කරන්න.'], ['Visual dishes සහ dietary badges', 'Dish images, spice levels, vegetarian/vegan tags සහ allergen warnings පෙන්වන්න.'], ['Self-ordering සහ waiter calling', 'Smartphone එකෙන් order කර waiter හෝ bill එකක් ඉල්ලා සිටින්න.'], ['Live out-of-stock', 'Sold-out specials digital menu එකේ වහාම mark කරන්න.']] },
  'mobixa-pos': { moduleNumber: 'මොඩියුලය 01 — counter POS සහ IMEI', title: 'IMEI barcode scanning සහ handset sales', description: 'එක් එක් 15-digit IMEI verify කරන high-speed mobile phone selling interface එකකි. Barcode scan කර warranty කාලය, supplier source සහ accessories පරීක්ෂා කරන්න.', bullets: [['Dual-IMEI validation', 'Phone එකකට SIM 1 සහ SIM 2 IMEIs දෙකම TRCSL registration verification සමඟ track කරන්න.'], ['Warranty serial tracking', 'Manufacturer සහ company warranty periods customer thermal invoice එකේ මුද්‍රණය කරන්න.'], ['Accessory stock depletion', 'Scan කරන විට cases, tempered glasses සහ chargers live stock එකෙන් ස්වයංක්‍රීයව අඩු කරන්න.'], ['Trade-in / old phone exchange', 'Second-hand buyback value එක new smartphone checkout total එකෙන් අඩු කරන්න.']] },
  'mobixa-repair': { moduleNumber: 'මොඩියුලය 02 — repair workshop', title: 'Digital job cards සහ technician assignment', description: 'Customer fault checklists, diagnostic quotes සහ technician job routing සමඟ phone repair intake කළමනාකරණය කරන්න. Spare parts සහ job commissions ද track කළ හැක.', bullets: [['Intake inspection sheet', 'Screen condition, scratches, battery health සහ PIN/pattern code signature සමඟ සටහන් කරන්න.'], ['Automated SMS status alerts', 'Repair ආරම්භ වූ විට, parts order කළ විට හෝ device එක ready වූ විට SMS යවන්න.'], ['Spare part allocation', 'Displays, batteries හෝ IC chips නිශ්චිත jobs වෙත assign කරන්න.'], ['Technician commissions', 'සම්පූර්ණ කළ repair job අනුව technician earnings ස්වයංක්‍රීයව ගණනය කරන්න.']] },
  'mobixa-stock': { moduleNumber: 'මොඩියුලය 03 — accessories inventory', title: 'Multi-bin stock control සහ reorder triggers', description: 'Visual low-stock alerts මඟින් accessory shortages වැළැක්වීම සහ Apple, Samsung, Xiaomi වැනි brands අනුව categorise කිරීම සිදු කරන්න.', bullets: [['Model compatibility matrix', 'Phone releases අතර compatible cases සහ cables වහාම සොයාගන්න.'], ['Automated reorder alerts', 'Screen protectors හෝ cables safety threshold එකට පහළ ගිය විට දැනුම් ගන්න.'], ['Supplier ledger සහ credit', 'Supplier balances, post-dated cheques සහ warranty return RMAs track කරන්න.'], ['Multi-branch stock transfer', 'Head office සහ branches අතර handsets සහ accessories gate passes සමඟ මාරු කරන්න.']] },
  'mobixa-owner': { moduleNumber: 'මොඩියුලය 04 — owner mobile portal', title: 'CEO live dashboard සහ cash audit', description: 'Smartphone එකෙන් ඕනෑම ස්ථානයක සිට shop revenue, cash register balances සහ repair queue real-time ලෙස බලන්න.', bullets: [['Real-time sales feeds', 'අද counter cash, card transactions සහ profit margins live ලෙස බලන්න.'], ['Shift drawer reconciliation', 'Expected cash සහ physical cashier drawer count සසඳා discrepancies නවත්වන්න.'], ['Uncollected repair warning', 'දින 30කට වැඩි කාලයක් රැඳී ඇති devices follow-up reminders සඳහා filter කරන්න.'], ['Cloud remote access', 'ඕනෑම mobile browser එකකින් SSL හරහා branches ආරක්ෂිතව review කරන්න.']] },
  'gymora-access': { moduleNumber: 'මොඩියුලය 01 — member access', title: 'Biometric fingerprint සහ RFID turnstile gate', description: 'Automated hardware integration මඟින් gym floor entry පාලනය කරන්න. RFID key fob හෝ fingerprint scanner එකකින් active subscription තත්පර 0.2කින් verify කරයි.', bullets: [['Turnstile gate relay', 'Valid active members සඳහා LAN/USB relay board හරහා turnstile unlock කරන්න.'], ['Expired member lockout', 'Expired subscription ඇතිවිට entry ස්වයංක්‍රීයව නවතා renew කිරීමට දැනුම් දෙන්න.'], ['Peak hour occupancy', 'Live head-count බලමින් trainer schedules සහ workout flow සැලසුම් කරන්න.'], ['Member photo ID display', 'Card sharing වැළැක්වීමට front desk monitor එකේ member photo සහ name පෙන්වන්න.']] },
  'gymora-billing': { moduleNumber: 'මොඩියුලය 02 — subscription billing', title: 'Recurring membership plans සහ WhatsApp alerts', description: '1, 3, 6 මාස සහ annual membership packages ස්වයංක්‍රීය කරන්න. WhatsApp සහ SMS reminders මඟින් renewals වැඩි කර unpaid workouts අවම කරන්න.', bullets: [['WhatsApp expiry alerts', 'Plan එක expire වීමට දින 7කට සහ දින 1කට පෙර payment link සමඟ message යවන්න.'], ['Package customization', 'Gym Only, Gym + Cardio, VIP Personal Training හෝ CrossFit access tiers නිර්වචනය කරන්න.'], ['Freezing සහ suspensions', 'Travel හෝ medical leave සඳහා configurable limits සමඟ membership pause කරන්න.'], ['Online card සහ cash receipting', 'PayHere, bank transfers හෝ cash භාරගෙන printable digital receipts ලබා දෙන්න.']] },
  'gymora-trainers': { moduleNumber: 'මොඩියුලය 03 — trainers සහ classes', title: 'Personal trainer schedules සහ client progress', description: 'Fitness instructors හට one-on-one PT slots, group spinning/Zumba classes සහ client body measurements කළමනාකරණය කිරීමට ඉඩ දෙයි.', bullets: [['PT slot booking', '1-hour workout sessions සඳහා interactive calendar එකෙන් trainer double-booking වැළැක්වීම.'], ['Trainer commission matrix', 'Personal training fees අනුව මාසික trainer split percentage ස්වයංක්‍රීයව ගණනය කරන්න.'], ['Body composition logs', 'Weight, body fat %, muscle mass සහ measurements milestone charts සමඟ track කරන්න.'], ['Digital workout cards', 'Member mobile එකෙන් බලන්න පුළුවන් chest, back, legs සහ cardio routines සකස් කරන්න.']] },
  'gymora-pos': { moduleNumber: 'මොඩියුලය 04 — supplement bar POS', title: 'Juice bar, protein shakes සහ merchandise POS', description: 'High-speed supplement counter එකකින් whey protein, pre-workout drinks, water සහ gym gear barcode scanning සමඟ අලෙවි කරන්න.', bullets: [['Quick touch POS', 'Protein shakes, energy drinks සහ bottled water සඳහා විශාල touch buttons භාවිතා කරන්න.'], ['Member tab accounts', 'Premium members හට supplements running account එකට charge කර month-end settle කිරීමට ඉඩ දෙන්න.'], ['Supplement expiry tracking', 'Vitamins, BCAAs සහ protein tubs සඳහා batch numbers සහ expiry dates track කරන්න.'], ['Thermal receipt printing', 'Gym events සහ promotions සඳහා QR codes සහිත 58mm/80mm receipts මුද්‍රණය කරන්න.']] }
};

const previewExamples = {
  'generic-pos': ['Counter sale එකක් සම්පූර්ණ කරන්න', [['භාණ්ඩය', 'SKU-102'], ['ප්‍රමාණය', '2'], ['ගෙවීම', 'Card']], 'භාණ්ඩ scan කර payment එක සටහන් කරන්න.', 'Sale එක save වී receipt එක සූදානම් වේ.'],
  'generic-stock': ['Supplier delivery එකක් සටහන් කරන්න', [['භාණ්ඩය', 'SKU-102'], ['Delivery පෙර', '8 units'], ['ලැබුණු ප්‍රමාණය', '12 units']], 'Stock item එකට ලැබුණු quantity එක සටහන් කරන්න.', 'Available stock units 20 දක්වා වැඩි වේ.'],
  'generic-analytics': ['දෛනික cash total එක පරීක්ෂා කරන්න', [['කාලය', 'අද'], ['System total', 'LKR 24,500'], ['ගණන් කළ cash', 'LKR 24,500']], 'Shift report එක විවෘත කර totals සසඳන්න.', 'Report එකේ වෙනස LKR 0 ලෙස පෙන්වයි.'],
  'generic-client': ['පෙර purchase එකක් සොයන්න', [['පාරිභෝගිකයා', 'Sample account'], ['Receipt', '#INV-1042'], ['කාල පරාසය', 'මෙම මාසය']], 'Customer purchase history එක විවෘත කරන්න.', 'Receipt #INV-1042 පරීක්ෂා කිරීමට සූදානම් වේ.'],
  'pos-terminal': ['Dine-in bill එකක් බෙදන්න', [['මේසය', '06'], ['Order', '2 chicken biryanis'], ['Bill total', 'LKR 2,400']], 'Diners දෙදෙනෙකු අතර bill එක සමානව බෙදන්න.', 'එක් diner කෙනෙක් LKR 1,200 ගෙවයි.'],
  'table-layout': ['Available table එකකට party එකක් seat කරන්න', [['මේසය 04', 'Occupied'], ['මේසය 06', 'Available'], ['Guests', '4']], 'Table 06 තෝරා dine-in order එකක් විවෘත කරන්න.', 'Floor plan එකේ Table 06 Occupied වේ.'],
  'kds-screen': ['අලුත් order එකක් kitchen එකට යවන්න', [['Ticket', 'KOT #042'], ['මේසය', '04'], ['Station', 'Grill']], 'Waiter screen එකෙන් order එක යවන්න.', 'Table number සමඟ ticket එක Grill station එකේ පෙන්වයි.'],
  'qr-menu': ['Table menu එකෙන් order කරන්න', [['මේසය', '06'], ['Menu item', 'Vegetable rice'], ['Dietary label', 'Vegetarian']], 'Table QR code එක scan කර dish එක තෝරා order යවන්න.', 'Order එක Table 06 සමඟ සම්බන්ධ වේ.'],
  'mobixa-pos': ['Warranty සහිත handset එකක් අලෙවි කරන්න', [['Scanned IMEI', '•••• 2104'], ['Item', '128 GB handset'], ['Warranty', 'මාස 12']], 'Phone එක scan කර checkout සම්පූර්ණ කරන්න.', 'Receipt එකේ handset IMEI සහ warranty කාලය පෙන්වයි.'],
  'mobixa-repair': ['Screen repair එකක් book කරන්න', [['Job card', '#1082'], ['දෝෂය', 'Cracked screen'], ['Technician', 'Assigned']], 'දෝෂය සටහන් කර repair එක technician කෙනෙකුට assign කරන්න.', 'Job එක workshop queue එකේ In progress ලෙස පෙන්වයි.'],
  'mobixa-stock': ['වේගයෙන් අලෙවි වන accessory එකක් restock කරන්න', [['භාණ්ඩය', 'USB-C cable'], ['අතැති stock', '4 units'], ['Reorder level', '10 units']], 'Reorder level ට පහළ items පරීක්ෂා කරන්න.', 'USB-C cables low-stock list එකේ පෙන්වයි.'],
  'mobixa-owner': ['Closing වෙලාවේ cash drawer එක පරීක්ෂා කරන්න', [['Expected cash', 'LKR 84,500'], ['Counted cash', 'LKR 84,500'], ['Difference', 'LKR 0']], 'Physical cash count එක shift total සමඟ සසඳන්න.', 'Drawer එක shift එක සඳහා reconcile වේ.'],
  'gymora-access': ['සාමාජිකයෙකු gym එකට check in කරන්න', [['Entry method', 'RFID card'], ['Member', 'GYM-0894'], ['Membership', 'Active']], 'Entrance එකේ member card එක tap කරන්න.', 'Access ලබා දී check-in එක සටහන් වේ.'],
  'gymora-billing': ['Expire වන membership එකක් renew කරන්න', [['Plan', 'Annual membership'], ['Reminder', 'Sent'], ['Payment method', 'Card']], 'Renewal payment එක සටහන් කරන්න.', 'Renewed membership එකට නව expiry date සහ receipt එකක් ලැබේ.'],
  'gymora-trainers': ['Personal training session එකක් book කරන්න', [['Member', 'GYM-0894'], ['Session', 'Personal training'], ['Available slot', '10:00 AM']], 'Trainer calendar එකේ available slot එකක් තෝරන්න.', 'Booking එක confirm වී slot එක reserve වේ.'],
  'gymora-pos': ['Member tab එකකට shake එකක් charge කරන්න', [['භාණ්ඩය', 'Protein shake'], ['ප්‍රමාණය', '1'], ['Total', 'LKR 850']], 'Payment option එක ලෙස member tab තෝරන්න.', 'LKR 850 member running balance එකට එක් වේ.']
};

export function getLocalizedProduct(product, lang = 'en') {
  if (!product || lang !== 'si') return product;
  const supplied = product.translations?.si || product.localized?.si || {};
  const fallback = productTranslations[product.id] || {};
  const localized = { ...fallback };
  Object.entries(supplied).forEach(([key, value]) => {
    const isMissing = value == null || value === '' || (Array.isArray(value) && value.length === 0);
    if (!isMissing) localized[key] = value;
  });
  return {
    ...product,
    ...Object.fromEntries(Object.entries(localized).filter(([key]) => key !== 'advantages' && key !== 'walkthrough')),
    advantages: localized.advantages || [],
    walkthrough: localized.walkthrough || []
  };
}

function localizeExample(example, type) {
  return previewExamples[type] || example;
}

export function localizeProductModules(product, modules, lang = 'en') {
  if (lang !== 'si') return modules;
  const source = productTranslations[product.id] || {};
  const supplied = product.translations?.si || product.localized?.si || {};
  const walkthrough = supplied.walkthrough || source.walkthrough || [];
  return modules.map((module, index) => {
    const suppliedModule = supplied.modules?.[index];
    if (suppliedModule && typeof suppliedModule === 'object') {
      return {
        ...module,
        ...suppliedModule,
        moduleNumber: suppliedModule.moduleNumber || module.moduleNumber,
        title: suppliedModule.title || module.title,
        description: suppliedModule.description || module.description,
        bullets: suppliedModule.bullets?.length ? suppliedModule.bullets : module.bullets
      };
    }
    const typed = typedModules[module.type] || commonModules[module.type];
    if (typed) {
      const title = typeof typed.title === 'function' ? typed.title(product) : typed.title;
      const description = typeof typed.description === 'function' ? typed.description(product) : typed.description;
      return { ...module, moduleNumber: typed.moduleNumber, title, description, bullets: typed.bullets.map(([label, text]) => ({ label, text })), example: localizeExample(module.example, module.type) };
    }
    const extra = walkthrough[index - 4];
    if (!extra) return { ...module, moduleNumber: module.moduleNumber.replace('MODULE', 'මොඩියුලය'), example: module.example };
    return {
      ...module,
      moduleNumber: `මොඩියුලය ${String(index + 1).padStart(2, '0')}`,
      title: extra[0],
      description: extra[1],
      bullets: extra[2].map(label => ({ label })),
      example: [extra[0], extra[2].map(label => [label, '✓']), extra[1], `${extra[0]} සාර්ථකව සටහන් වේ.`]
    };
  });
}

export { productTranslations };
