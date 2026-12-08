export const baseModuleExamples = {
  'mobixa-pos': [
    'Sell a handset with a warranty',
    [['Scanned IMEI', '•••• 2104'], ['Item', '128 GB handset'], ['Warranty', '12 months']],
    'Scan the phone and complete checkout.',
    'The receipt lists the handset IMEI and warranty period.',
  ],
  'mobixa-repair': [
    'Book a screen repair',
    [['Job card', '#1082'], ['Fault', 'Cracked screen'], ['Technician', 'Assigned']],
    'Record the fault and assign the repair to a technician.',
    'The job appears in the workshop queue as In progress.',
  ],
  'mobixa-stock': [
    'Restock a fast-selling accessory',
    [['Item', 'USB-C cable'], ['On hand', '4 units'], ['Reorder level', '10 units']],
    'Review items that have fallen below their reorder level.',
    'USB-C cables appear on the low-stock list.',
  ],
  'mobixa-owner': [
    'Check the cash drawer at closing',
    [['Expected cash', 'LKR 84,500'], ['Counted cash', 'LKR 84,500'], ['Difference', 'LKR 0']],
    'Compare the physical cash count with the shift total.',
    'The drawer is reconciled for the shift.',
  ],
  'pos-terminal': [
    'Split a dine-in bill',
    [['Table', '06'], ['Order', '2 chicken biryanis'], ['Bill total', 'LKR 2,400']],
    'Split the bill equally between two diners.',
    'Each diner pays LKR 1,200.',
  ],
  'table-layout': [
    'Seat a party at an available table',
    [['Table 04', 'Occupied'], ['Table 06', 'Available'], ['Guests', '4']],
    'Select Table 06 and open a dine-in order.',
    'Table 06 changes to Occupied on the floor plan.',
  ],
  'kds-screen': [
    'Send a new order to the kitchen',
    [['Ticket', 'KOT #042'], ['Table', '04'], ['Station', 'Grill']],
    'Send the order from the waiter screen.',
    'The ticket appears at the grill station with the table number.',
  ],
  'qr-menu': [
    'Order from the table menu',
    [['Table', '06'], ['Menu item', 'Vegetable rice'], ['Dietary label', 'Vegetarian']],
    'Scan the table QR code, choose a dish and submit the order.',
    'The order is linked to Table 06.',
  ],
  'gymora-access': [
    'Check a member into the gym',
    [['Entry method', 'RFID card'], ['Member', 'GYM-0894'], ['Membership', 'Active']],
    'Tap the member card at the entrance.',
    'Access is granted and the check-in is recorded.',
  ],
  'gymora-billing': [
    'Renew an expiring membership',
    [['Plan', 'Annual membership'], ['Reminder', 'Sent'], ['Payment method', 'Card']],
    'Record the renewal payment.',
    'The renewed membership has a new expiry date and a receipt.',
  ],
  'gymora-trainers': [
    'Book a personal training session',
    [['Member', 'GYM-0894'], ['Session', 'Personal training'], ['Available slot', '10:00 AM']],
    'Choose an available slot on the trainer calendar.',
    'The booking is confirmed and the slot is reserved.',
  ],
  'gymora-pos': [
    'Charge a shake to a member tab',
    [['Item', 'Protein shake'], ['Quantity', '1'], ['Total', 'LKR 850']],
    'Choose the member tab as the payment option.',
    'LKR 850 is added to the member’s running balance.',
  ],
  'generic-pos': [
    'Complete a counter sale',
    [['Item', 'SKU-102'], ['Quantity', '2'], ['Payment', 'Card']],
    'Scan the items and record the payment.',
    'The sale is saved and a receipt is ready.',
  ],
  'generic-stock': [
    'Record a delivery from a supplier',
    [['Item', 'SKU-102'], ['Before delivery', '8 units'], ['Received', '12 units']],
    'Record the quantity received against the stock item.',
    'Available stock rises to 20 units.',
  ],
  'generic-analytics': [
    'Review the daily cash total',
    [['Period', 'Today'], ['System total', 'LKR 24,500'], ['Counted cash', 'LKR 24,500']],
    'Open the shift report and compare the totals.',
    'The report shows a difference of LKR 0.',
  ],
  'generic-client': [
    'Find a previous purchase',
    [['Customer', 'Sample account'], ['Receipt', '#INV-1042'], ['Date range', 'This month']],
    'Open the customer’s purchase history.',
    'Receipt #INV-1042 is available for review.',
  ],
};

const constructionExamples = [
  ['Record a contractor credit sale', [['Material', 'Steel bars'], ['Quantity', '2 tonnes'], ['Account', 'Contractor C-12']], 'Add the delivery to the contractor’s credit account.', 'The sale appears against the contractor’s payment milestones.'],
  ['Tint paint for a site delivery', [['Colour', 'Warm white'], ['Base paint', '4 litres'], ['Delivery', 'Site A']], 'Apply the tint formula and record the material prepared for delivery.', 'Base stock is reduced and the delivery can be tracked.'],
];
const educationExamples = [
  ['Check a student in and review tuition', [['Student', 'ST-204'], ['Card scan', '08:05 AM'], ['Tuition', 'Balance due']], 'Scan the student card and look up the fee record.', 'Attendance is recorded and the outstanding tuition is visible.'],
  ['Prepare a term report', [['Student', 'ST-204'], ['Term', 'Term 2'], ['Subject', 'Mathematics']], 'Enter the mark and generate the report card.', 'The term report is ready to share through the parent portal.'],
];

export const productModuleExamples = {
  mobixa: [
    ['Look up a handset warranty', [['Scanned IMEI', '•••• 2104'], ['Receipt', '#INV-1042'], ['Warranty', '12 months']], 'Scan the handset to find its original sale.', 'The receipt and recorded warranty period are available together.'],
    ['Tell a customer their phone is ready', [['Repair', 'Screen replacement'], ['Job card', '#1082'], ['Pickup status', 'Ready']], 'Mark the repair as ready for collection.', 'The customer receives an SMS pickup notification.'],
  ],
  dineflow: [
    ['Deduct ingredients after a sale', [['Dish', 'Chicken biryani'], ['Portions sold', '2'], ['Rice per portion', '150 g']], 'Record the order against its recipe.', 'Rice stock decreases by 300 g.'],
    ['Review delivery sales together', [['Channel A', 'LKR 3,200'], ['Channel B', 'LKR 2,800'], ['Period', 'Today']], 'Open the consolidated billing view.', 'The two channels show a combined total of LKR 6,000.'],
  ],
  gymora: [
    ['Pause a member’s plan', [['Member', 'GYM-0894'], ['Plan', 'Annual'], ['Freeze period', '2 weeks']], 'Record the requested membership freeze.', 'The member’s plan shows the pause period.'],
    ['Review a member’s workout progress', [['Member', 'GYM-0894'], ['Workout', 'Strength training'], ['Check-in', 'Week 4']], 'Record the latest measurements on the member profile.', 'The trainer can compare the new measurements with earlier milestones.'],
  ],
  exxplan: [
    ['Ring up a weighed grocery item', [['Item', 'Loose rice'], ['Weight', '0.75 kg'], ['Price per kg', 'LKR 240']], 'Scan the scale barcode at checkout.', 'The bill shows LKR 180 for 0.75 kg.'],
    ['Order more stock before closing', [['Item', '500 g rice packs'], ['In stock', '6'], ['Reorder level', '10']], 'Check the supplier order generated for the low-stock item.', 'The order is ready to review before the shift closes.'],
  ],
  pharmacare: [
    ['Find a medicine and check its expiry', [['Lookup', 'Active ingredient'], ['Batch', 'B-052'], ['Time to expiry', '30 days']], 'Search by ingredient and open the matching batch.', 'The expiry warning is visible before the batch is selected.'],
    ['Retrieve a prescription for an audit', [['Prescription', 'RX-042'], ['Scan', 'On file'], ['Period', 'This month']], 'Open the saved scan and review the audit report.', 'The scanned prescription can be reviewed with the product records.'],
  ],
  buildtrack: constructionExamples,
  'hardware-construction': constructionExamples,
  eduportal: educationExamples,
  'school-institute': educationExamples,
  swiftlogix: [
    ['Dispatch a delivery truck', [['Trip', 'TR-024'], ['Route', 'Colombo to Kandy'], ['Fuel', '40 L']], 'Assign the truck and issue its waybill.', 'The trip is logged with a waybill and fuel record.'],
    ['Review a driver’s trip allowance', [['Trip', 'TR-024'], ['Overtime', '2 hours'], ['Vehicle renewal', 'Due next month']], 'Record the overtime and check the vehicle renewal alert.', 'The trip allowance and renewal date are visible.'],
  ],
  'manufacturing-erp': [
    ['Create a work order from a bill of materials', [['Order', 'WO-024'], ['Product', 'Desk assembly'], ['Quantity', '10']], 'Open the bill of materials and create an assembly work order.', 'The assembly line can see the order and its component requirements.'],
    ['Inspect a completed production batch', [['Batch', 'B-024'], ['Expected', '10 units'], ['Passed', '9 units']], 'Record the inspection results for the batch.', 'One unit is flagged in the quality record.'],
  ],
  'garment-apparel': [
    ['Track a style sent to a subcontractor', [['Style', 'Oxford shirt'], ['Variant', 'Blue / M'], ['Quantity', '100']], 'Record the style and quantity for subcontract work.', 'The style variant and subcontract billing can be reviewed together.'],
    ['Prepare fabric and tags for a run', [['Fabric roll', 'R-240'], ['Weight', '180 GSM'], ['Style', 'Oxford shirt']], 'Check fabric yield and print barcode swing tags.', 'The production run has fabric stock details and scannable tags.'],
  ],
  'auto-spare-parts': [
    ['Find the part for a workshop job', [['Part number', 'BP-042'], ['Vehicle', 'Sample vehicle'], ['Job card', 'WS-018']], 'Look up compatible parts and add the selected part to the job.', 'The workshop job shows the part alongside the inspection checklist.'],
    ['Review the work done on a vehicle', [['Registration', 'Sample vehicle 018'], ['Labour', '2 hours'], ['Job card', 'WS-018']], 'Record the technician’s labour and open the service history.', 'The completed visit and labour time are visible together.'],
  ],
  'hotel-resort-pms': [
    ['Book a room through the hotel website', [['Stay', '2 nights'], ['Room', 'Deluxe double'], ['Source', 'Direct booking']], 'Choose an available room in the direct booking widget.', 'The reservation appears in the room calendar.'],
    ['Add a restaurant bill to a guest’s room', [['Room', '208'], ['Cleaning status', 'Clean'], ['Restaurant charge', 'LKR 3,500']], 'Post the restaurant bill to the guest’s room.', 'The room account includes the restaurant charge for checkout.'],
  ],
  'microfinance-leasing': [
    ['Record a field installment collection', [['Account', 'Sample account 14'], ['Schedule', 'Weekly'], ['Collected', 'LKR 2,500']], 'Record the payment in the collector app.', 'The installment record reflects the collection.'],
    ['Review an overdue account', [['Account', 'Sample account 14'], ['Payment status', 'Overdue'], ['Collateral document', 'On file']], 'Open the account to review its calculated charges and records.', 'The overdue charges and stored documents are available for review.'],
  ],
  'salon-spa-erp': [
    ['Schedule a salon visit', [['Service', 'Hair treatment'], ['Time', '2:30 PM'], ['Therapist', 'Assigned']], 'Confirm the appointment in the schedule.', 'The booking is recorded and an SMS reminder is scheduled.'],
    ['Record a treatment against a package', [['Visit', 'Hair treatment'], ['Package', '3 prepaid sessions'], ['Treatment notes', 'On file']], 'Apply a prepaid session to the visit and save the notes.', 'The visit is recorded and two sessions remain.'],
  ],
  'realestate-rental': [
    ['Invoice rent for a leased unit', [['Unit', 'Apartment 02'], ['Lease', 'Signed'], ['Monthly rent', 'LKR 65,000']], 'Review the active lease and monthly rent invoice.', 'The rent invoice is ready for the scheduled email.'],
    ['Reconcile the unit’s utilities', [['Unit', 'Apartment 02'], ['Previous reading', '1,240 kWh'], ['Current reading', '1,300 kWh']], 'Enter the new meter reading and review the landlord statement.', 'The utility record shows 60 kWh of usage.'],
  ],
  'warehouse-3pl': [
    ['Pick stock for an order', [['Order', 'WH-018'], ['Location', 'Aisle A / Shelf 04'], ['Quantity', '3 cartons']], 'Follow the picking list and scan the item at its location.', 'The picking record shows three cartons collected.'],
    ['Log a damaged return', [['Waybill', 'WB-041'], ['Returned', '1 carton'], ['Condition', 'Damaged']], 'Look up the waybill and record the damage on return.', 'The return log links the damage to the original waybill.'],
  ],
};
