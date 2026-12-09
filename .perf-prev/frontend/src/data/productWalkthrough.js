import { baseModuleExamples, productModuleExamples } from './modulePreviewExamples.js';

const moduleEmojis = {
  'pos-terminal': '🧾',
  'table-layout': '🪑',
  'kds-screen': '🍳',
  'qr-menu': '📱',
  'mobixa-pos': '📱',
  'mobixa-repair': '🛠️',
  'mobixa-stock': '📦',
  'mobixa-owner': '📊',
  'gymora-access': '🔑',
  'gymora-billing': '💳',
  'gymora-trainers': '🏋️',
  'gymora-pos': '🥤',
  'generic-pos': '🧾',
  'generic-stock': '📦',
  'generic-analytics': '📊',
  'generic-client': '💬',
};

const focusedModules = {
  mobixa: [
    ['Warranty & Serial Lookup', '🔎', 'Match a handset to its sale and warranty using the serial details recorded at checkout.', ['IMEI scan', 'Warranty period', 'Thermal invoice']],
    ['Repair Pickup Notifications', '📨', 'Follow the repair job status and notify customers by SMS when their device is ready to collect.', ['Repair job card', 'Ready for pickup', 'Customer SMS']],
  ],
  dineflow: [
    ['Recipe & Ingredient Stock', '🥬', 'Track the raw ingredients used in dishes as orders come in.', ['Recipe ingredients', 'Order quantities', 'Ingredient stock deduction']],
    ['Delivery Order Consolidation', '🛵', 'Bring orders and billing from delivery aggregators into one view.', ['Delivery orders', 'Aggregator billing', 'Consolidated totals']],
  ],
  gymora: [
    ['Member Renewals & Pauses', '🗓️', 'Manage renewals, reminders and membership freezes from the front desk.', ['Renewal reminders', 'Membership freeze', 'Payment receipts']],
    ['Workout & Progress Tracking', '📈', 'Record member measurements and review workout routines alongside progress milestones.', ['Body measurements', 'Milestone charts', 'Digital workout cards']],
  ],
};

const constructionTopics = [['Materials & Contractor Accounts', '🏗️'], ['Deliveries & Paint Tinting', '🚚']];
const educationTopics = [['Attendance & Tuition', '🎓'], ['Report Cards & Parent Updates', '📚']];

const catalogTopics = {
  exxplan: [['Scales & Barcode Checkout', '⚖️'], ['Supplier Orders & Till Closing', '🧾']],
  pharmacare: [['Medicine Lookup & Expiry', '💊'], ['Prescriptions & Audit Reports', '📋']],
  buildtrack: constructionTopics,
  eduportal: educationTopics,
  swiftlogix: [['Dispatch & Fuel Tracking', '🚛'], ['Driver Allowances & Renewals', '📅']],
  'manufacturing-erp': [['Production Planning & Work Orders', '🏭'], ['Materials Planning & Quality Checks', '🔍']],
  'garment-apparel': [['Style Inventory & Subcontracting', '🧵'], ['Fabric Stock & Swing Tags', '🏷️']],
  'auto-spare-parts': [['Parts Lookup & Workshop Jobs', '🔧'], ['Technician Time & Service History', '🚘']],
  'hotel-resort-pms': [['Reservations & Direct Bookings', '🏨'], ['Housekeeping & Room Charges', '🛎️']],
  'hardware-construction': constructionTopics,
  'microfinance-leasing': [['Installments & Field Collections', '💳'], ['Interest & Collateral Records', '📁']],
  'salon-spa-erp': [['Appointments & Staff Commissions', '✂️'], ['Treatment Records & Gift Packages', '🎁']],
  'school-institute': educationTopics,
  'realestate-rental': [['Lease Agreements & Rent Invoices', '🏠'], ['Utilities & Landlord Statements', '🧮']],
  'warehouse-3pl': [['Warehouse Locations & Picking', '📦'], ['Waybills & Returns', '🚚']],
};

export function expandProductWalkthrough(product, baseModules) {
  const features = (product.features || []).filter(feature => typeof feature === 'string' && feature.trim());
  const extraModules = focusedModules[product.id] ||
    features.reduce((groups, feature, index) => {
      if (index % 2 !== 0) return groups;
      const [title, emoji] = catalogTopics[product.id]?.[index / 2] || [feature, '✨'];
      groups.push([title, emoji, '', features.slice(index, index + 2)]);
      return groups;
    }, []);

  return [
    ...baseModules.map(module => ({
      ...module,
      emoji: moduleEmojis[module.type],
      example: baseModuleExamples[module.type],
    })),
    ...extraModules.map(([title, emoji, description, labels], index) => {
      const number = String(baseModules.length + index + 1).padStart(2, '0');
      return {
        moduleNumber: `MODULE ${number}`,
        title,
        emoji,
        description,
        bullets: labels.map(label => ({ label })),
        example: productModuleExamples[product.id]?.[index],
      };
    }),
  ];
}
