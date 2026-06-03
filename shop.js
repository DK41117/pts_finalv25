/* ============================================
   PRECISION TECH SOLUTIONS — SHOP CORE
   Product database + cart + render helpers
   ============================================ */

// ─── PRODUCT DATABASE ───
const PRODUCTS = [
  // GPS TRACKERS — HARDWIRED
  {
    id: 'wired-4g',
    hasSubscription: true,
    name: 'Wired 4G Tracker',
    category: 'gps',
    subcat: 'hardwired',
    benefit: 'Real-time tracking with remote immobilizer',
    price: 149,
    img: 'img-wired-4g.png',
    imgCover: true,
    badge: 'popular',
    rating: 4.8,
    reviews: 42,
    bullets: [
      'Real-time location updates to the minute',
      '4G connectivity with automatic 2G fallback',
      'Geofencing with instant breach alerts',
      'Remote engine immobilization on theft or non-payment',
      'G-sensors monitor driving behavior and speed',
      'Professional installation — hidden and tamper-resistant'
    ],
    desc: 'Our most popular tracker for fleet managers and rental companies. The Wired 4G Tracker pinpoints vehicle location in real-time and is ideal for route, trip and mileage logging. G-sensors detect harsh driving and speeding. On theft or non-payment you can remotely activate the engine immobilizer.'
  },
  {
    id: 'wired-connect-4g',
    hasSubscription: true,
    name: 'Wired Connect 4G Tracker',
    category: 'gps',
    subcat: 'hardwired',
    benefit: 'CAN-bus + remote door control + fuel monitoring',
    price: 199,
    img: 'img-wired-connect-4g.png',
    badge: 'pro',
    rating: 4.9,
    reviews: 28,
    bullets: [
      'Full CAN-bus integration',
      'Real-time fuel consumption and tank level',
      'Remote door lock/unlock',
      'Actual odometer reading from dashboard',
      'Diagnostic fault code retrieval',
      'Geofencing, immobilizer, speed monitoring'
    ],
    desc: 'The Wired Connect Tracker is the premium choice for fleet managers who want full control. Beyond real-time tracking it offers CAN-bus integration for deeper vehicle insights including fuel, mileage, and remote door control.'
  },
  // GPS TRACKERS — OBD
  {
    id: 'obd-connect-4g',
    hasSubscription: true,
    name: 'OBD Connect 4G Tracker',
    category: 'gps',
    subcat: 'obd',
    benefit: 'Plug & play in the OBD port — install in 30 seconds',
    price: 169,
    img: 'https://rentaltracker.nl/wp-content/uploads/2024/03/OBD-CONNECT-4G-TRACKER-STAAND-ZONDER-MUNT-scaled-1.webp',
    badge: 'popular',
    rating: 4.7,
    reviews: 67,
    bullets: [
      'Plug & play — no installation needed',
      'CAN-bus readout via OBD-II port',
      'Real-time track & trace + geofencing',
      'Fuel consumption and driving behavior monitoring',
      'Easy to move between vehicles',
      'Works on all vehicles from 2002 onwards'
    ],
    desc: 'The OBD Connect 4G is ideal for businesses that want better fleet visibility without needing professional installation. Plug the tracker into the OBD port and you\'re done.'
  },
  // GPS TRACKERS — RENTAL / FLEET
  {
    id: 'relay-4g',
    hasSubscription: true,
    name: 'Relay 4G Tracker',
    category: 'gps',
    subcat: 'rental',
    benefit: 'Real-time tracking & anti-theft for rental fleets',
    price: 109,
    inStockCw: true,
    img: 'https://primary.jwwb.nl/public/t/u/v/temp-xumilyftvowqgyuufutz/relay-4g-tracker-staand-zonder-munt-scaled-high-7nrxyz.jpg',
    badge: 'popular',
    rating: 4.8,
    reviews: 91,
    bullets: [
      'Real-time location to the minute',
      '4G connectivity, worldwide coverage',
      'Mobile app — access your fleet anywhere',
      'Plug & play installation via relay',
      'Geofencing with instant notifications',
      'Optional immobilizer via Relay-foot accessory'
    ],
    desc: 'The Relay Tracker is widely used by fleet managers and rental companies who want to monitor their fleet but keep their trackers flexible and broadly deployable. The tracker has every function of the Wired Tracker except the immobilizer (which is optional via the Relay-foot accessory).'
  },
  {
    id: 'trailer-4g',
    hasSubscription: true,
    name: 'Trailer 4G Tracker',
    category: 'gps',
    subcat: 'rental',
    benefit: 'Built specifically for trailers and semi-trailers',
    price: 169,
    img: 'img-wired-4g.png',
    imgCover: true,
    badge: 'pro',
    rating: 4.7,
    reviews: 19,
    bullets: [
      'Designed for trailers, semi-trailers and tow units',
      'Runs on its own power — no continuous current needed',
      'Real-time track & trace',
      'Transport monitoring via G-sensors',
      'Geofencing and route logging',
      'Professional installation included'
    ],
    desc: 'The Trailer Tracker is purpose-built for transport companies with trailers, semi-trailers, tow units and even box trucks. Operates independently on its own power source for continuous security.'
  },
  {
    id: 'tacho-4g',
    hasSubscription: true,
    name: 'Tacho 4G Tracker',
    category: 'gps',
    subcat: 'rental',
    benefit: 'Fleet management for trucks & coaches',
    price: 269,
    img: 'img-tacho-4g.png',
    imgCover: true,
    badge: 'pro',
    rating: 4.9,
    reviews: 14,
    bullets: [
      'Full tachograph integration',
      'Driving / rest time compliance',
      'CAN-bus vehicle data',
      'Fuel consumption and transport monitoring',
      'Remote door control',
      'Actual dashboard odometer reading'
    ],
    desc: 'The Tacho Tracker optimally supports fleet management of your trucks, vans and coaches. Full tachograph integration for automatic driving and rest time logging.'
  },
  // GPS TRACKERS — DECOY / STEALTH
  {
    id: 'stealth-compact',
    hasSubscription: true,
    name: 'Stealth Compact Tracker',
    category: 'gps',
    subcat: 'decoy',
    benefit: 'No installation · undetectable · 5-year battery',
    price: 149,
    img: 'https://primary.jwwb.nl/public/t/u/v/temp-xumilyftvowqgyuufutz/stealth-compact-tracker-3-high-53xk4e.jpg',
    badge: 'popular',
    rating: 4.9,
    reviews: 56,
    bullets: [
      'No installation needed — place in vehicle or equipment and it works',
      'Fully undetectable by GPS sweepers, scanners and signal detectors',
      'Up to 5-year battery life on a single set — maintenance-free',
      'Autonomous operation — own GPS, antenna and power supply',
      'Compact form factor — easy to hide, anywhere',
      'Continuous real-time tracking activatable in emergencies',
      'Quickly transferable to other vehicles or equipment'
    ],
    desc: 'The easiest way to start with vehicle tracking. No cables, no technician, no OBD port required — just place the Stealth Compact in your vehicle, equipment or trailer and it does its job from that moment on. By default it transmits its location 1-2× per day, making it virtually undetectable by GPS sweepers or jammers. In case of theft, activate continuous real-time tracking with one tap. Fully autonomous on its own battery with up to 5 years of life — no reinstallation, no replacements.'
  },
  {
    id: 'obd-decoy-vag',
    name: 'OBD Decoy — VAG',
    category: 'gps',
    subcat: 'decoy',
    benefit: 'For Volkswagen / Audi / Porsche / Lamborghini / Skoda / Seat / MAN',
    price: 54.95,
    img: 'img-decoy-vag.png',
    badge: 'new',
    rating: 4.6,
    reviews: 23,
    bullets: [
      'Replaces the real OBD port as a decoy',
      'Specifically for VAG group models',
      'Forces thieves to hunt for the real port',
      'Combine with Stealth Tracker for maximum security',
      'Easy installation in 5 minutes',
      'Discreet in everyday use'
    ],
    desc: 'The OBD Decoy/Dummy is a diversion that prevents car thieves from immediately accessing the real OBD port. Designed specifically for VAG models (Volkswagen, Audi, Porsche, Lamborghini, Skoda, Seat, MAN).'
  },
  {
    id: 'obd-decoy-ford',
    name: 'OBD Decoy — Ford Transit',
    category: 'gps',
    subcat: 'decoy',
    benefit: 'For Ford Transit (older models)',
    price: 54.95,
    img: 'img-decoy-ford-transit.png',
    rating: 4.5,
    reviews: 11,
    bullets: [
      'Replaces the real OBD port as a decoy',
      'Specifically for older Ford Transit models',
      'Forces thieves to hunt for the real port',
      'Combine with Stealth Tracker for maximum security',
      'Easy installation in 5 minutes',
      'Discreet in everyday use'
    ],
    desc: 'OBD Decoy/Dummy designed for older Ford Transit models. A diversion that keeps the real OBD port hidden from thieves.'
  },
  {
    id: 'obd-decoy-toyota',
    name: 'OBD Decoy — Toyota / Mazda',
    category: 'gps',
    subcat: 'decoy',
    benefit: 'For Toyota / Mazda and other models',
    price: 54.95,
    img: 'img-decoy-toyota-mazda.png',
    rating: 4.5,
    reviews: 9,
    bullets: [
      'Replaces the real OBD port as a decoy',
      'For Toyota, Mazda and other models',
      'Forces thieves to hunt for the real port',
      'Combine with Stealth Tracker for maximum security',
      'Easy installation in 5 minutes',
      'Discreet in everyday use'
    ],
    desc: 'OBD Decoy/Dummy for Toyota, Mazda and other models. A diversion that keeps the real OBD port hidden from thieves.'
  },
  {
    id: 'obd-decoy-range-rover',
    name: 'OBD Decoy — Range Rover / Land Rover',
    category: 'gps',
    subcat: 'decoy',
    benefit: 'For Range Rover / Land Rover models',
    price: 59.95,
    img: 'img-decoy-range-rover.png',
    rating: 4.7,
    reviews: 8,
    bullets: [
      'Replaces the real OBD port as a decoy',
      'Specifically for Range Rover / Land Rover models',
      'Forces thieves to hunt for the real port',
      'Combine with Stealth Tracker for maximum security',
      'Easy installation in 5 minutes',
      'Discreet in everyday use'
    ],
    desc: 'OBD Decoy/Dummy designed for Range Rover and Land Rover models. A diversion that keeps the real OBD port hidden from thieves.'
  },
  {
    id: 'obd-decoy-fiat',
    name: 'OBD Decoy — Fiat / Citroën / Opel / Peugeot / Renault',
    category: 'gps',
    subcat: 'decoy',
    benefit: 'For Fiat / Citroën / Opel / Peugeot / Renault',
    price: 54.95,
    img: 'img-decoy-fiat.png',
    rating: 4.5,
    reviews: 10,
    bullets: [
      'Replaces the real OBD port as a decoy',
      'For Fiat, Citroën, Opel, Peugeot and Renault',
      'Forces thieves to hunt for the real port',
      'Combine with Stealth Tracker for maximum security',
      'Easy installation in 5 minutes',
      'Discreet in everyday use'
    ],
    desc: 'OBD Decoy/Dummy for Fiat, Citroën, Opel, Peugeot and Renault models. A diversion that keeps the real OBD port hidden from thieves.'
  },
  {
    id: 'personal-tracker',
    hasSubscription: true,
    name: 'Personal Tracker',
    category: 'gps',
    subcat: 'decoy',
    benefit: 'SOS button & location for personal safety',
    price: 199,
    img: 'img-personal-tracker.png',
    rating: 4.7,
    reviews: 31,
    bullets: [
      'SOS panic button for emergencies',
      'Man-down detection — automatic fall alert',
      'Real-time location of the wearer',
      'Geofencing for care clients or workers',
      'Compact wearable form factor',
      'Own power supply'
    ],
    desc: 'The Personal GPS Tracker is ideal for urgent help requests or emergencies where the person in question is no longer able to call for help themselves.'
  },

  // DASHCAMS
  {
    id: 'dashcam-fx2-pro-2k-front',
    name: 'Dashcam IRoad FX2 PRO 2K (front only)',
    category: 'dashcam',
    subcat: 'frontrear',
    benefit: '2K front camera — sharp single-channel',
    price: 349,
    priceInstall: 650,
    img: 'img-dashcam-fx2-pro-2k-front.png',
    imgCover: true,
    badge: 'new',
    rating: 4.7,
    reviews: 18,
    bullets: [
      '2K QHD front camera',
      'Night recording with high-sensitivity sensor',
      'Built-in WiFi for app access',
      'G-sensor incident detection',
      'Loop recording',
      'Compact, discreet design'
    ],
    desc: 'The IRoad FX2 PRO 2K (front only) is a sharp single-channel dashcam with 2K front recording. Reliable front-facing evidence for everyday driving.'
  },
  {
    id: 'dashcam-fx2-pro-2k',
    name: 'Dashcam IRoad FX2 PRO 2K (front + rear)',
    category: 'dashcam',
    subcat: 'frontrear',
    benefit: '2K front + rear camera — sharp dual-channel',
    price: 449,
    priceInstall: 750,
    img: 'img-dashcam-fx2-pro-2k.png',
    imgCover: true,
    rating: 4.7,
    reviews: 24,
    bullets: [
      '2K QHD front camera',
      'Rear camera included for full coverage',
      'Night recording with high-sensitivity sensor',
      'Built-in WiFi for app access',
      'G-sensor incident detection',
      'Loop recording'
    ],
    desc: 'The IRoad FX2 PRO 2K (front + rear) is a sharp dual-channel dashcam with 2K front recording and a rear camera. Reliable evidence for everyday driving, front and rear.'
  },
  {
    id: 'dashcam-fx10-pro-4k',
    name: 'Dashcam IRoad FX10 PRO 4K (front + rear)',
    category: 'dashcam',
    subcat: 'frontrear',
    benefit: '4K UHD front + Full HD rear — flagship dual-channel',
    price: 649,
    priceInstall: 950,
    img: 'img-dashcam-fx10-pro-4k-frontback.png',
    imgCover: true,
    badge: 'popular',
    rating: 4.9,
    reviews: 38,
    bullets: [
      '4K UHD front camera with wide field of view',
      'Full HD rear camera included',
      'Sony STARVIS night recording',
      'Built-in WiFi & GPS',
      'G-sensor — automatic incident lock',
      'Loop recording with large SD support'
    ],
    desc: 'The IRoad FX10 PRO 4K is the flagship dual-channel dashcam: razor-sharp 4K front recording combined with a Full HD rear camera. Essential for accidents, rear-end situations and parking incidents.'
  },
  {
    id: 'dashcam-oem-25k',
    name: 'Dashcam OEM-look 2.5K',
    category: 'dashcam',
    subcat: 'frontrear',
    benefit: '2.5K mirror dashcam — discreet OEM look',
    price: 550,
    priceMax: 750,
    priceInstall: 800,
    priceInstallMax: 1050,
    img: 'img-dashcam-oem-25k.png',
    imgCover: true,
    rating: 4.5,
    reviews: 31,
    bullets: [
      '2.5K resolution recording',
      'Rear-view mirror design — discreet OEM look',
      'Front + rear camera with HDR',
      'Touchscreen operation',
      'GPS module included',
      'Includes 32GB SD card'
    ],
    desc: 'The OEM-look 2.5K dashcam integrates discreetly into your rear-view mirror for a factory-fitted appearance. Sharp 2.5K recording front and rear with HDR and an easy touchscreen. Price depends on configuration.'
  },
  // BUNDLES
  {
    id: 'bundle-gps-dashcam',
    hasSubscription: true,
    name: 'GPS + Dashcam Bundle',
    category: 'bundle',
    subcat: 'bundle',
    benefit: 'Relay 4G Tracker + IRoad FX2 PRO 2K Dashcam — save €29',
    price: 269,
    priceWas: 298,
    img: 'https://primary.jwwb.nl/public/t/u/v/temp-xumilyftvowqgyuufutz/relay-4g-tracker-staand-zonder-munt-scaled-high-7nrxyz.jpg',
    badge: 'bundle',
    rating: 4.8,
    reviews: 17,
    bullets: [
      '1× Relay 4G Tracker with app',
      '1× Dashcam IRoad FX2 PRO 2K',
      '€50 installation discount',
      'One invoice, one warranty',
      '€29 savings vs. buying separately',
      'For private and business use'
    ],
    desc: 'The complete vehicle security combo: real-time tracking via app AND continuous dashcam evidence. Our most popular combination for private customers and small fleets.'
  },
  {
    id: 'bundle-fleet-pro',
    hasSubscription: true,
    name: 'Fleet Pro Bundle',
    category: 'bundle',
    subcat: 'bundle',
    benefit: 'Wired Connect + IRoad FX10 PRO 4K — everything for your fleet',
    price: 899,
    priceWas: 998,
    img: 'img-dashcam-fx10-pro-4k-frontback.png',
    imgCover: true,
    badge: 'pro',
    rating: 4.9,
    reviews: 6,
    bullets: [
      '1× Wired Connect 4G with CAN-bus',
      '1× Dashcam IRoad FX10 PRO 4K (front & rear)',
      'Real-time tracking + 4K evidence',
      'Professional installation included',
      'Fleet dashboard license for 12 months',
      'For transport, courier and construction businesses'
    ],
    desc: 'The ultimate combination for fleet managers: full vehicle telemetry via CAN-bus AND sharp 4K video evidence front and rear. Includes professional installation.'
  }
];

// Subcategory labels
const SUBCATS = {
  gps: [
    { id: 'all', label: 'All Trackers' },
    { id: 'obd', label: 'OBD Trackers' },
    { id: 'hardwired', label: 'Hardwired Trackers' },
    { id: 'rental', label: 'Rental / Fleet Trackers' },
    { id: 'decoy', label: 'Decoy GPS Systems' }
  ],
  dashcam: [
    { id: 'all', label: 'All Dashcams' },
    { id: 'frontrear', label: 'Front & Rear Dashcams' }
  ]
};


// ─── CURRENCY (EUR + XCG shown side by side) ───
// Internal conversion only — the rate is NOT displayed anywhere on the site.
const XCG_RATE = 2.09;

function fmtEur(amount) {
  return '€' + Number(amount).toFixed(2).replace('.', ',');
}
function fmtXcg(amount) {
  return 'XCG ' + Math.ceil(Number(amount) * XCG_RATE);
}
// Combined price label with clear market labels:
//   €149,00 (Netherlands)  /  XCG 312 (Curaçao)
function priceLabel(amount) {
  return '<span class="cur-eur">' + fmtEur(amount) + ' <span class="cur-mkt">Netherlands</span></span>'
    + '<span class="cur-sep">/</span>'
    + '<span class="cur-xcg">' + fmtXcg(amount) + ' <span class="cur-mkt">Curaçao</span></span>';
}
// Compact version for tight spots (cart totals, pay button): no market badges.
function priceLabelCompact(amount) {
  return fmtEur(amount) + ' <span class="cur-xcg-sm">/ ' + fmtXcg(amount) + '</span>';
}
// Range-aware label for a product (handles priceMax for ranges like the OEM dashcam).
function priceLabelFor(p) {
  if (p.priceMax && p.priceMax !== p.price) {
    const eur = fmtEur(p.price) + ' – ' + fmtEur(p.priceMax);
    const xcg = 'XCG ' + Math.ceil(p.price * XCG_RATE) + ' – ' + Math.ceil(p.priceMax * XCG_RATE);
    return '<span class="cur-eur">' + eur + ' <span class="cur-mkt">Netherlands</span></span>'
      + '<span class="cur-sep">/</span>'
      + '<span class="cur-xcg">' + xcg + ' <span class="cur-mkt">Curaçao</span></span>';
  }
  return priceLabel(p.price);
}

// ─── DELIVERY / STOCK (Curaçao vs Netherlands) ───
// Only the Relay 4G Tracker is in stock on Curaçao. All other products are
// available to order with an estimated 1–3 week lead time. In the Netherlands
// all products can be delivered quickly.
function stockLabel(p) {
  return p.inStockCw
    ? 'In stock on Curaçao'
    : 'Available to order';
}
function deliveryNote(p) {
  return p.inStockCw
    ? 'In stock on Curaçao · Fast delivery in the Netherlands'
    : 'Available to order — estimated delivery 1 to 3 weeks · Fast delivery in the Netherlands';
}

// ─── MONTHLY SUBSCRIPTION TIERS (per tracker) ───
// Netherlands: priced in EUR, per vehicle per month.
// Curaçao: priced in XCG, per vehicle per month (different volume brackets).
const SUBSCRIPTION = {
  nl: {
    currency: 'EUR',
    note: 'Per vehicle, per month. Prices excl. VAT.',
    tiers: [
      { range: '1 – 10 vehicles',   price: '€6,90 p/m' },
      { range: '11 – 100 vehicles', price: '€5,90 p/m' },
      { range: '100+ vehicles',     price: '€4,90 p/m' }
    ]
  },
  cw: {
    currency: 'XCG',
    note: 'Per vehicle, per month. Prices incl. VAT. Applies to all trackers.',
    tiers: [
      { range: '1 – 5 vehicles',   price: 'XCG 30 p/m' },
      { range: '6 – 10 vehicles',  price: 'XCG 25 p/m' },
      { range: '11 – 20 vehicles', price: 'XCG 22 p/m' }
    ],
    oneOff: 'XCG 225 (incl. installation)',
    urgent: 'XCG 325'
  }
};

// ─── SUBSCRIPTION — NUMERIC TIERS FOR LIVE CALCULATION ───
// Per vehicle, per month. Tiers are evaluated PER PRODUCT (per its own qty).
// NL in EUR, CW in XCG — different brackets per market (from the price sheet).
const SUB_TIERS = {
  nl: {
    currency: 'EUR',
    symbol: '€',
    note: 'Per vehicle / month · excl. VAT',
    // [maxQty, pricePerMonth]  (use Infinity for the top bracket)
    brackets: [
      { upTo: 10,       price: 6.90 },
      { upTo: 100,      price: 5.90 },
      { upTo: Infinity, price: 4.90 }
    ]
  },
  cw: {
    currency: 'XCG',
    symbol: 'XCG ',
    note: 'Per vehicle / month · incl. VAT',
    brackets: [
      { upTo: 5,        price: 30 },
      { upTo: 10,       price: 25 },
      { upTo: Infinity, price: 22 }
    ]
  }
};

// Active market for the subscription display: 'nl' (€) or 'cw' (XCG).
const MARKET_KEY = 'pts_market';
function getMarket() {
  try { const m = localStorage.getItem(MARKET_KEY); return (m === 'cw') ? 'cw' : 'nl'; }
  catch (e) { return 'nl'; }
}
function setMarket(m) {
  try { localStorage.setItem(MARKET_KEY, m === 'cw' ? 'cw' : 'nl'); } catch (e) {}
}

// Format a monthly amount in the active market's currency.
function fmtMonthly(amount, market) {
  const t = SUB_TIERS[market];
  if (market === 'nl') return '€' + Number(amount).toFixed(2).replace('.', ',');
  return 'XCG ' + Math.round(amount);
}

// Per-unit monthly price for a given quantity in a given market.
function subUnitPrice(qty, market) {
  const t = SUB_TIERS[market];
  const n = Math.max(1, qty || 1);
  for (const b of t.brackets) { if (n <= b.upTo) return b.price; }
  return t.brackets[t.brackets.length - 1].price;
}

// Does this product carry a monthly subscription?
function hasSub(p) { return !!(p && p.hasSubscription); }

// Slim subscription line for product cards. Shows the active market only.
// Compact = true renders a tighter single-line version (used on cards).
function subscriptionCardLine(p) {
  if (!hasSub(p)) return '';
  const m = getMarket();
  const unit = subUnitPrice(1, m); // card shows the entry (1-unit) rate
  return `<div class="pc-sub" data-sub-card>`
    + `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5v5l3 2"/></svg>`
    + `<span class="pc-sub-amt">+ ${fmtMonthly(unit, m)}<span class="pc-sub-pm"> / month</span></span>`
    + `<span class="pc-sub-note">tracking subscription · from</span>`
    + `</div>`;
}

// ─── INSTALLATION SERVICES (Netherlands) ───
const SERVICES_NL = [
  { service: 'GPS installation — standard',               t1: '€85',              t2: '€65',         lead: 'Within 1 week' },
  { service: 'GPS + engine immobilizer',                  t1: '€125',             t2: '€100',        lead: 'Within 1 week' },
  { service: 'GPS + accessories (buttons / switches)',    t1: '€125',             t2: '€100',        lead: 'Within 1 week' },
  { service: 'Dashcam (front only)',                      t1: '€125',             t2: '€100',        lead: 'Within 1 week' },
  { service: 'Dashcam (front + rear)',                    t1: '€175',             t2: '€150',        lead: 'Within 1 week' },
  { service: 'Rush installation',                         t1: '+€125 per vehicle', t2: 'on request', lead: 'Within 24 hours' },
  { service: 'Super-rush installation',                   t1: '+€200 per vehicle', t2: 'on request', lead: 'Within 6 hours' },
  { service: 'OBD dummy/decoy installation',              t1: '€85',              t2: 'on request',  lead: 'Within 1 week' }
];

// ─── CALL-OUT / TRAVEL COSTS (Netherlands) ───
const TRAVEL_NL = [
  { dist: 'up to 60 km',   price: '€50' },
  { dist: '60 – 100 km',   price: '€75' },
  { dist: '100 – 150 km',  price: '€100' },
  { dist: '150 – 200 km',  price: '€125' },
  { dist: '200+ km',       price: 'on request' }
];

// ─── DASHCAM PRICING (per unit + incl. installation, 1–6 units) ───
const DASHCAM_PRICING = [
  { name: 'Dashcam IRoad FX2 PRO 2K (front only)',    unit: '€349',          install: '€650' },
  { name: 'Dashcam IRoad FX2 PRO 2K (front + rear)',  unit: '€449',          install: '€750' },
  { name: 'Dashcam IRoad FX10 PRO 4K (front + rear)', unit: '€649',          install: '€950' },
  { name: 'Dashcam OEM-look 2.5K',                    unit: '€550 – €750',   install: '€800 – €1.050' }
];
const DASHCAM_PRICING_CW = [
  { name: 'Dashcam IRoad FX2 PRO 2K (front only)',    unit: 'XCG 730',           install: 'XCG 1.359' },
  { name: 'Dashcam IRoad FX2 PRO 2K (front + rear)',  unit: 'XCG 938',           install: 'XCG 1.568' },
  { name: 'Dashcam IRoad FX10 PRO 4K (front + rear)', unit: 'XCG 1.356',         install: 'XCG 1.986' },
  { name: 'Dashcam OEM-look 2.5K',                    unit: 'XCG 1.150 – 1.568', install: 'XCG 1.672 – 2.195' }
];

// ─── INSTALLATION & TRAVEL (Curaçao) ───
const SERVICES_CW = {
  note: 'On Curaçao there are no separate call-out fees. Installation: XCG 50 – 75. For the Relay 4G Tracker installation is already included.',
  install: 'XCG 50 – 75',
  travel: 'No call-out fee',
  relayNote: 'Relay 4G Tracker — installation included'
};

// ─── CART STATE (localStorage backed) ───
const CART_KEY = 'pts_cart_v1';

function getCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    // Sanitize: keep only valid items with a positive integer qty and a known product.
    return raw
      .filter(i => i && typeof i.id === 'string')
      .map(i => ({ id: i.id, qty: Math.max(0, parseInt(i.qty, 10) || 0) }))
      .filter(i => i.qty > 0 && (typeof PRODUCTS === 'undefined' || PRODUCTS.some(p => p.id === i.id)));
  } catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  showToast('Added to cart');
}
function removeFromCart(productId) {
  saveCart(getCart().filter(i => i.id !== productId));
}
function updateQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  if (qty <= 0) saveCart(cart.filter(i => i.id !== productId));
  else { item.qty = qty; saveCart(cart); }
}
function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}
function cartTotal() {
  return getCart().reduce((sum, i) => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return p ? sum + p.price * i.qty : sum;
  }, 0);
}
function updateCartBadge() {
  const badges = document.querySelectorAll('.nav-cart-count');
  const c = cartCount();
  badges.forEach(b => {
    b.textContent = c;
    b.dataset.count = c;
    // Explicitly hide when empty so a phantom badge can never show.
    b.style.display = c > 0 ? '' : 'none';
  });
}

// ─── TOAST ───
function showToast(msg) {
  let t = document.getElementById('pts-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'pts-toast';
    t.className = 'toast';
    t.innerHTML = '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg><span></span>';
    document.body.appendChild(t);
  }
  t.querySelector('span').textContent = msg;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2200);
}

// ─── PRODUCT CARD RENDER ───
function productCardHTML(p) {
  const badge = p.badge === 'popular' ? '<span class="pc-badge popular">Most Popular</span>' :
                p.badge === 'pro' ? '<span class="pc-badge pro">Professional</span>' :
                p.badge === 'new' ? '<span class="pc-badge new">New</span>' :
                p.badge === 'bundle' ? '<span class="pc-badge bundle">Bundle</span>' : '';
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  const wasHTML = p.priceWas ? `<span class="pc-price-was">${fmtEur(p.priceWas)}</span>` : '';
  return `
    <article class="product-card fade-up" data-id="${p.id}">
      <div class="pc-img-wrap ${p.imgCover ? 'cover' : ''}">
        <div class="pc-badges">${badge}</div>
        <div class="pc-stock${p.inStockCw ? '' : ' to-order'}">${stockLabel(p)}</div>
        <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
      </div>
      <div class="pc-body">
        <div class="pc-name">${p.name}</div>
        <div class="pc-benefit">${p.benefit}</div>
        <div class="pc-rating"><span class="pc-stars">${stars}</span><span class="pc-rating-count">(${p.reviews})</span></div>
        <div class="pc-price-row">
          <div class="pc-price">${priceLabelFor(p)}</div>
          ${wasHTML}
        </div>
        <div class="vat-note">Prices excl. VAT</div>
        ${subscriptionCardLine(p)}
        <div class="pc-delivery">${deliveryNote(p)}</div>
      </div>
      <div class="pc-actions">
        <button class="pc-btn pc-btn-add" onclick="addToCart('${p.id}')">
          <svg viewBox="0 0 24 24"><path d="M3 3h2l3 12h12l2-8H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
          Add to Cart
        </button>
        <a class="pc-btn pc-btn-view" href="product.html?id=${p.id}">View Details</a>
      </div>
    </article>`;
}

// ─── BUNDLE CARD RENDER (wider) ───
function bundleCardHTML(p) {
  const wasHTML = p.priceWas ? `<span class="pc-price-was">${fmtEur(p.priceWas)}</span>` : '';
  return `
    <article class="bundle-card fade-up" data-id="${p.id}">
      <div class="pc-img-wrap ${p.imgCover ? 'cover' : ''}">
        <div class="pc-badges"><span class="pc-badge bundle">Bundle Deal</span></div>
        <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
      </div>
      <div class="bundle-info">
        <div class="pc-cat">${p.id === 'bundle-fleet-pro' ? 'Fleet Solution' : 'Private & Business'}</div>
        <h3 class="pc-name">${p.name}</h3>
        <p class="pc-benefit">${p.benefit}</p>
        <div class="pc-price-row">
          <div class="pc-price">${priceLabelFor(p)}</div>
          ${wasHTML}
        </div>
        <div class="vat-note">Prices excl. VAT</div>
        ${subscriptionCardLine(p)}
        <div class="pc-delivery">${deliveryNote(p)}</div>
        <div class="pc-actions">
          <button class="pc-btn pc-btn-add" onclick="addToCart('${p.id}')">
            <svg viewBox="0 0 24 24"><path d="M3 3h2l3 12h12l2-8H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
            Add to Cart
          </button>
          <a class="pc-btn pc-btn-view" href="product.html?id=${p.id}">View Bundle</a>
        </div>
      </div>
    </article>`;
}

// ─── RENDER PRODUCT GRID ───
function renderGrid(containerId, products, useBundleCard = false) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = products.map(p => useBundleCard ? bundleCardHTML(p) : productCardHTML(p)).join('');
  // re-observe new fade-up elements
  if (window.observeFadeUps) window.observeFadeUps();
}

// ─── RENDER HERO PRODUCT (large featured card) ───
function renderHeroProduct(containerId, productId, opts = {}) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const tagLabel = opts.tagLabel || 'Our top pick';
  const subtitle = opts.subtitle || 'GPS Tracker · Plug & Play';
  const specs = opts.specs || [];
  const specsHTML = specs.map(s => `
    <div class="hp-spec">
      <div class="hp-spec-icon">${s.icon}</div>
      <div class="hp-spec-text">${s.title}<small>${s.sub}</small></div>
    </div>
  `).join('');
  el.innerHTML = `
    <article class="hero-product scale-in" data-id="${p.id}">
      <div class="hp-img-wrap">
        <div class="hp-img-glow"></div>
        <span class="hp-stock-pill${p.inStockCw ? '' : ' to-order'}">${stockLabel(p)}</span>
        <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
      </div>
      <div class="hp-info">
        <span class="hp-tag">
          <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ${tagLabel}
        </span>
        <div class="hp-cat">${subtitle}</div>
        <h2>${p.name}</h2>
        <p class="hp-lead">${opts.lead || p.desc}</p>
        ${specs.length ? `<div class="hp-specs">${specsHTML}</div>` : ''}
        <div class="hp-actions">
          <div class="hp-price">${priceLabelFor(p)}</div>
          <button class="hp-btn-add" onclick="addToCart('${p.id}')">
            <svg viewBox="0 0 24 24"><path d="M3 3h2l3 12h12l2-8H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
            Add to Cart
          </button>
          <a class="hp-btn-view" href="product.html?id=${p.id}">View Details</a>
        </div>
        <div class="hp-delivery">${deliveryNote(p)}</div>
        <div class="vat-note">Prices excl. VAT</div>
        ${subscriptionCardLine(p)}
      </div>
    </article>
  `;
  if (window.observeFadeUps) window.observeFadeUps();
}

// ─── ON LOAD ───
document.addEventListener('DOMContentLoaded', updateCartBadge);
