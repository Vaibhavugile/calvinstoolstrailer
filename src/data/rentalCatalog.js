// Single source of truth for the 2026 Calvin's Tools rental catalog.
// Prices are USD and are transcribed from the supplied 2026 Rental Catalog PDF.
export const rentalCatalog = {
  currency: 'USD',
  contact: { phone: '+1 770-746-4733', email: 'info@calvinstools.com', office: '2066 Joseph E. Boone Blvd NW, Atlanta, GA 30314', trailerYard: 'Mableton, GA' },
  bookingRules: {
    daily: 'Choose any single available date.',
    weekend: 'Saturday and Sunday only (as requested for the website booking flow).',
    weekly: 'Choose any start date; the rental covers 7 consecutive calendar days.',
    monthly: 'Choose any start date; the initial rental period is 30 days and renews every 30 days.'
  },
  trailers: [
    {
      slug: '16-ft-classic', name: '16 ft Classic', year: 2025, size: '16 ft', model: 'Classic',
      prices: { daily: 450, weekend: 850, weekly: 1350, monthly: 2295 },
      highlights: ['Stove, oven and charbroiler', '2025 model', 'Full kitchen setup'],
      equipment: ['4-burner stove with oven', '15 in griddle', '15 in charbroiler', 'Single-tank 2-basket fryer', 'Salad prep refrigerator', 'Commercial drink refrigerator', 'UL fire suppression', 'A/C and heater'],
      monthlyPackages: [
        { id: 'basic', name: 'Basic', price: 1950, details: ['Fully equipped 2025 food trailer', 'No generator', 'No propane tank'], note: 'For owners who already have their own generator and propane.' },
        { id: 'standard', name: 'Standard', price: 2295, details: ['Fully equipped 2025 food trailer', '9,500 W standard generator', 'One full propane tank'], note: 'Everything you need to cook on day one.' },
        { id: 'quiet-inverter', name: 'Quiet Inverter', price: 2495, details: ['Fully equipped 2025 food trailer', '9,500 W quiet inverter generator', 'One full propane tank'], note: 'Quieter running for events and spots close to customers.' }
      ]
    },
    {
      slug: '14-ft-fry-burger', name: '14 ft Fry & Burger', year: 2026, size: '14 ft', model: 'Fry & Burger',
      prices: { daily: 550, weekend: 995, weekly: 1650, monthly: 2695 },
      highlights: ['48 in griddle', 'Dual-tank 4-basket fryer', 'LED roof sign and digital menu screen'],
      equipment: ['48 in griddle', 'Dual-tank 4-basket fryer', 'Under-counter salad prep refrigerator', 'Drink refrigerator', 'UL fire suppression', 'A/C and heater', 'Solar Wi-Fi', 'LED roof sign and digital menu screen']
    },
    {
      slug: '16-ft-premium', name: '16 ft Premium', year: 2026, size: '16 ft', model: 'Premium',
      prices: { daily: 650, weekend: 1195, weekly: 1950, monthly: 2995 },
      highlights: ['Food warmer', 'Upright fridge/freezer', 'LED roof sign and digital menu screen'],
      equipment: ['36 in griddle', 'Dual-tank 4-basket fryer', 'Upright refrigerator / freezer', 'Upright food warmer', 'Drink refrigerator', 'UL fire suppression', 'A/C and heater', 'Solar Wi-Fi', 'LED roof sign and digital menu screen']
    }
  ],
  included: ['9,500 W standard generator (except Basic monthly package)', 'Fully equipped kitchen', 'Fire suppression system', 'Walk-through at pickup', 'One full 100 lb propane tank (except Basic monthly package)', 'A/C and heating', 'Refrigeration', 'Technical support'],
  monthlyUpgrades: [
    { id: 'quiet-generator', name: 'Quiet inverter generator, 9,500 W', price: 200, frequency: 'monthly' },
    { id: 'pos-system', name: 'POS system', price: 99, frequency: 'monthly' },
    { id: 'extra-propane', name: 'Additional full 100 lb propane tank', price: 175, frequency: 'one-time' }
  ],
  businessPro: { name: 'Business Pro Package', price: 399, frequency: 'monthly', includes: ['Quiet inverter generator', 'POS system', 'One additional full propane tank', 'Priority customer support', 'One equipment add-on of your choice, up to $225/month value'] },
  propaneRefill: { name: 'Propane refill if a tank comes back not full', price: 80, unit: 'per tank' },
  equipmentAddons: [
    { id: 'steam-table', name: 'Steam table', daily: 35, weekend: 75, weekly: 125, monthly: 225 },
    { id: 'upright-freezer', name: 'Upright freezer', daily: 50, weekend: 110, weekly: 210, monthly: 349 },
    { id: 'extra-fryer', name: 'Extra fryer', daily: 45, weekend: 95, weekly: 175, monthly: 299 },
    { id: 'extra-griddle', name: 'Extra griddle', daily: 45, weekend: 95, weekly: 175, monthly: 299 },
    { id: 'cotton-candy', name: 'Cotton candy machine', daily: 30, weekend: 60, weekly: 110, monthly: 199 },
    { id: 'popcorn', name: 'Popcorn machine', daily: 25, weekend: 50, weekly: 85, monthly: 149 },
    { id: 'snow-cone', name: 'Snow cone machine', daily: 25, weekend: 50, weekly: 85, monthly: 149 },
    { id: 'hot-dog-roller', name: 'Hot dog roller', daily: 20, weekend: 45, weekly: 75, monthly: 125 },
    { id: 'work-table', name: 'Work table', daily: 20, weekend: 45, weekly: 75, monthly: 125 },
    { id: 'nacho-warmer', name: 'Nacho cheese warmer', daily: 15, weekend: 35, weekly: 60, monthly: 99 }
  ],
  deposits: [
    { label: 'Daily, weekend, weekly · Georgia', amount: 500 },
    { label: 'Monthly · Georgia', amount: 1000 },
    { label: 'Monthly · FL, AL, SC, NC, TN, MS, KY, LA', amount: 1500 },
    { label: 'Monthly · all other states', amount: 2000, qualifier: 'from' }
  ],
  insurance: {
    shortTerm: { daily: 25, weekend: 75, weekly: 175, description: 'Rental insurance' },
    monthly: { min: 120, max: 160, description: 'Typical estimate per month for your own commercial policy; at least $45,000 trailer coverage.' },
    coverage: ['Theft', 'Fire', 'Collision', 'Physical damage', 'Comprehensive'],
    requirements: ["Calvin's Holding Group LLC listed as lienholder and loss payee", 'Certificate of Insurance (COI) sent before release', 'Progressive is preferred, but any commercial insurer works']
  },
  maintenance: [
    { id: 'standard', name: 'Standard', price: 150, details: ['One service visit per month', 'Troubleshooting and operating support', 'Electrical, plumbing and equipment issues from normal use'] },
    { id: 'premium', name: 'Premium Protection', price: 299, details: ['Everything in Standard', 'Two service visits per month, priority scheduling', 'Up to $500 approved repair coverage per rental', 'Standard return cleaning covered'] }
  ],
  otherFees: [
    { name: 'Cleaning and prep · daily, weekend, weekly', amount: 150, unit: 'per rental' },
    { name: 'Delivery and pickup · round-trip miles', amount: 3.5, unit: 'per mile', minimum: 150, minimumLabel: '$150 minimum' },
    { name: 'Late payment · after a 3-day grace period', amount: 150, unit: 'per occurrence' },
    { name: 'Holdover · kept past the term without renewal', amount: 175, unit: 'per day' }
  ],
  steps: [
    ['Choose your trailer', 'Pick a trailer or package and your rental dates. We check availability.'],
    ['Accept your quote', 'We send a full quote by text or email with every charge listed.'],
    ['Sign the rental agreement', 'Terms, payments, insurance, care and return conditions.'],
    ['Pay the deposit', 'Signed agreement plus deposit reserves your trailer.'],
    ['Set up insurance', 'Short-term: add ours. Monthly: send us your COI.'],
    ['Maintenance or prep fee', 'Monthly: Standard $150 or Premium $299 per month. Short-term: $150 cleaning and prep fee.'],
    ['Show your ID', 'A valid driver’s license or government ID for whoever takes the trailer.'],
    ['Pickup or delivery', 'Final payment, a photo inspection together, and you are open.']
  ],
  policies: [
    'Weekend rental is listed as Friday to Sunday in the supplied catalog. The online booking selector is configured for Saturday–Sunday per the requested website rule; confirm this business-policy difference before publishing.',
    'Daily, weekend and weekly rentals: Georgia customers. Out-of-state rentals: monthly, delivered.',
    'Monthly rentals renew every 30 days with no long-term lease.',
    'Two 16 ft Premium units and one of each other model are listed in the catalog.',
    'Availability changes daily. A trailer is reserved once the rental agreement is signed and the deposit is paid.',
    'Deposit is refunded after return inspection, less damage, missing items, extra cleaning or unpaid balance.',
    'Out-of-state support: remote video support, covered parts shipped free, and approved local technician visits reimbursed up to $150/month (Premium: $300).',
    'Plans are not insurance and do not cover customer-caused damage, accidents, misuse or unauthorized changes.',
    'Return clean, grease-free and working, with propane tank full; refill is $80 per tank.',
    'Self-pickup: provide tow vehicle make, model and year; bring proper hitch and driver’s license. Pick up within 3 days of approval or up to 20% of deposit may be forfeited.',
    'Ownership Builder: earn up to $500 credit for every on-time monthly payment, up to $4,000 over 8 months, toward buying a trailer. Terms and eligibility apply.'
  ]
};

export const money = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
