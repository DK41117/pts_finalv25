// ─────────────────────────────────────────────────────────────────────────
//  /api/create-checkout.js   —   Vercel Serverless Function
// ─────────────────────────────────────────────────────────────────────────
//
//  Creates a Stripe Checkout Session for the cart.
//
//  TWO CASES, handled automatically:
//   1. Cart has NO subscription products  → mode: 'payment' (one-off only).
//   2. Cart HAS a GPS tracker / bundle    → mode: 'subscription':
//        • hardware  = one-time line items (charged once, on the first invoice)
//        • tracking  = recurring monthly line items (per vehicle, tiered price)
//      The customer pays the hardware now and is billed the monthly amount
//      every month afterwards — exactly the model on the site.
//
//  Prices live HERE, server-side. Never trust amounts from the browser.
//  Keep PRODUCT_PRICES + SUB tiers in sync with shop.js.
//
//  ENV VARS (set in Vercel):  STRIPE_SECRET_KEY, SITE_URL
// ─────────────────────────────────────────────────────────────────────────

const Stripe = require('stripe');

// One-off hardware prices in EUR (must match shop.js).
const PRODUCT_PRICES = {
  "wired-4g": 149,
  "wired-connect-4g": 199,
  "obd-connect-4g": 169,
  "relay-4g": 109,
  "trailer-4g": 169,
  "tacho-4g": 269,
  "stealth-compact": 149,
  "obd-decoy-vag": 54.95,
  "obd-decoy-ford": 54.95,
  "obd-decoy-toyota": 54.95,
  "obd-decoy-range-rover": 59.95,
  "obd-decoy-fiat": 54.95,
  "personal-tracker": 199,
  "dashcam-fx2-pro-2k-front": 349,
  "dashcam-fx2-pro-2k": 449,
  "dashcam-fx10-pro-4k": 649,
  "dashcam-oem-25k": 550,
  "bundle-gps-dashcam": 269,
  "bundle-fleet-pro": 899,
};

const PRODUCT_NAMES = {
  "wired-4g": "Wired 4G Tracker",
  "wired-connect-4g": "Wired Connect 4G Tracker",
  "obd-connect-4g": "OBD Connect 4G Tracker",
  "relay-4g": "Relay 4G Tracker",
  "trailer-4g": "Trailer 4G Tracker",
  "tacho-4g": "Tacho 4G Tracker",
  "stealth-compact": "Stealth Compact Tracker",
  "obd-decoy-vag": "OBD Decoy \u2014 VAG",
  "obd-decoy-ford": "OBD Decoy \u2014 Ford Transit",
  "obd-decoy-toyota": "OBD Decoy \u2014 Toyota / Mazda",
  "obd-decoy-range-rover": "OBD Decoy \u2014 Range Rover / Land Rover",
  "obd-decoy-fiat": "OBD Decoy \u2014 Fiat / Citro\u00ebn / Opel / Peugeot / Renault",
  "personal-tracker": "Personal Tracker",
  "dashcam-fx2-pro-2k-front": "Dashcam IRoad FX2 PRO 2K (front only)",
  "dashcam-fx2-pro-2k": "Dashcam IRoad FX2 PRO 2K (front + rear)",
  "dashcam-fx10-pro-4k": "Dashcam IRoad FX10 PRO 4K (front + rear)",
  "dashcam-oem-25k": "Dashcam OEM-look 2.5K",
  "bundle-gps-dashcam": "GPS + Dashcam Bundle",
  "bundle-fleet-pro": "Fleet Pro Bundle",
};

// Which products carry a monthly subscription (must match shop.js).
const HAS_SUB = {
  "wired-4g": true,
  "wired-connect-4g": true,
  "obd-connect-4g": true,
  "relay-4g": true,
  "trailer-4g": true,
  "tacho-4g": true,
  "stealth-compact": true,
  "obd-decoy-vag": false,
  "obd-decoy-ford": false,
  "obd-decoy-toyota": false,
  "obd-decoy-range-rover": false,
  "obd-decoy-fiat": false,
  "personal-tracker": true,
  "dashcam-fx2-pro-2k-front": false,
  "dashcam-fx2-pro-2k": false,
  "dashcam-fx10-pro-4k": false,
  "dashcam-oem-25k": false,
  "bundle-gps-dashcam": true,
  "bundle-fleet-pro": true,
};

// Monthly subscription tiers, per vehicle. NL in EUR, CW in XCG.
// Evaluated PER PRODUCT on its own quantity (matches the site).
const SUB_TIERS = {
  nl: { currency: 'eur', brackets: [
    { upTo: 10, price: 6.90 }, { upTo: 100, price: 5.90 }, { upTo: Infinity, price: 4.90 }
  ]},
  cw: { currency: 'xcg', brackets: [
    { upTo: 5, price: 30 }, { upTo: 10, price: 25 }, { upTo: Infinity, price: 22 }
  ]}
};

function subUnitPrice(qty, market) {
  const t = SUB_TIERS[market] || SUB_TIERS.nl;
  const n = Math.max(1, qty || 1);
  for (const b of t.brackets) { if (n <= b.upTo) return b.price; }
  return t.brackets[t.brackets.length - 1].price;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.SITE_URL || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { items, customer, orderId } = body || {};
    // Market drives the subscription currency/tier. Only 'nl' or 'cw'.
    const market = (body && body.market === 'cw') ? 'cw' : 'nl';

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // NOTE: Stripe subscriptions require a single currency. The NL market bills
    // monthly in EUR; the CW (XCG) market is not a Stripe-settlement currency,
    // so for CW we bill the hardware in EUR and record the agreed XCG monthly
    // amount in metadata for manual/local billing. (See SETUP guide.)
    const subCurrency = 'eur';

    const oneTimeItems = [];
    const recurringItems = [];
    let cwMonthlyNote = '';

    for (const item of items) {
      const price = PRODUCT_PRICES[item.id];
      if (price == null) return res.status(400).json({ error: `Unknown product: ${item.id}` });
      const qty = Math.max(1, parseInt(item.qty, 10) || 1);

      // Hardware (one-time)
      oneTimeItems.push({
        price_data: {
          currency: 'eur',
          product_data: { name: PRODUCT_NAMES[item.id] || item.id },
          unit_amount: Math.round(price * 100)
        },
        quantity: qty
      });

      // Monthly subscription (recurring) for trackers/bundles
      if (HAS_SUB[item.id]) {
        if (market === 'nl') {
          const unit = subUnitPrice(qty, 'nl');
          recurringItems.push({
            price_data: {
              currency: 'eur',
              product_data: { name: `${PRODUCT_NAMES[item.id] || item.id} — monthly tracking subscription` },
              unit_amount: Math.round(unit * 100),
              recurring: { interval: 'month' }
            },
            quantity: qty
          });
        } else {
          // CW: record agreed XCG monthly amount for local billing.
          const unit = subUnitPrice(qty, 'cw');
          cwMonthlyNote += `${PRODUCT_NAMES[item.id] || item.id}: ${qty} x XCG ${unit}/m; `;
        }
      }
    }

    const hasRecurring = recurringItems.length > 0;
    const mode = hasRecurring ? 'subscription' : 'payment';
    const lineItems = hasRecurring ? recurringItems.concat(oneTimeItems) : oneTimeItems;

    const params = {
      mode,
      line_items: lineItems,
      automatic_payment_methods: undefined, // set below for payment mode
      customer_email: (customer && customer.email) || undefined,
      client_reference_id: orderId || undefined,
      shipping_address_collection: { allowed_countries: ['NL', 'BE', 'DE', 'LU', 'CW'] },
      metadata: {
        orderId: orderId || '',
        market,
        customer_name: (customer && customer.name) || '',
        customer_phone: (customer && customer.phone) || '',
        company: (customer && customer.company) || '',
        vat: (customer && customer.vat) || '',
        notes: (customer && customer.notes) || '',
        cw_monthly: cwMonthlyNote
      },
      success_url: `${process.env.SITE_URL}/order-confirmed.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.SITE_URL}/checkout.html`
    };

    if (mode === 'payment') {
      params.automatic_payment_methods = { enabled: true };
    } else {
      // subscription mode: enable the same methods that support recurring
      params.payment_method_types = ['card', 'ideal', 'bancontact'];
      // copy metadata onto the subscription too, for your records
      params.subscription_data = { metadata: params.metadata };
    }

    const session = await stripe.checkout.sessions.create(params);
    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('Stripe error:', err);
    return res.status(500).json({ error: 'Could not create checkout session' });
  }
};
