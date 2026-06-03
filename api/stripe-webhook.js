// ─────────────────────────────────────────────────────────────────────────
//  /api/stripe-webhook.js   —   Vercel Serverless Function
// ─────────────────────────────────────────────────────────────────────────
//
//  Stripe calls this after a payment/subscription is completed. This is the
//  only trustworthy "it's paid" signal. Emails you the order so you can fulfil
//  it and (for subscriptions) know the recurring amount that will be billed.
//
//  ENV VARS:  STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, ORDER_EMAIL, RESEND_API_KEY
//  (the last two optional — without them, the order is logged in Vercel.)
// ─────────────────────────────────────────────────────────────────────────

const Stripe = require('stripe');

module.exports.config = { api: { bodyParser: false } };

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end('Method not allowed');

  const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers['stripe-signature'];
  const rawBody = await readRawBody(req);

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const s = event.data.object;
    const m = s.metadata || {};
    const total = (s.amount_total / 100).toFixed(2);
    const ship = s.shipping_details && s.shipping_details.address;
    const shipLine = ship
      ? `${ship.line1}${ship.line2 ? ', ' + ship.line2 : ''}, ${ship.postal_code} ${ship.city}, ${ship.country}`
      : '(see Stripe Dashboard)';
    const isSub = s.mode === 'subscription';

    const summary =
`PAID ORDER — ${m.orderId || s.id}
Type: ${isSub ? 'Hardware + MONTHLY SUBSCRIPTION' : 'One-off purchase'}
Market: ${m.market || 'nl'}

CUSTOMER
${m.customer_name || '(unknown)'}${m.company ? ' (' + m.company + ')' : ''}
Email: ${(s.customer_details && s.customer_details.email) || ''}
Phone: ${m.customer_phone || ''}
${m.vat ? 'VAT: ' + m.vat + '\n' : ''}
SHIPPING
${shipLine}

PAID NOW: EUR ${total}
${isSub ? 'A monthly subscription has been created in Stripe (Billing → Subscriptions).' : ''}
${m.cw_monthly ? 'CURAÇAO MONTHLY (bill locally in XCG): ' + m.cw_monthly + '\n' : ''}
${m.notes ? 'NOTES:\n' + m.notes + '\n' : ''}
Confirmed by Stripe. Forward to Rental Tracker and ship.`;

    console.log(summary);

    if (process.env.RESEND_API_KEY && process.env.ORDER_EMAIL) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: 'orders@precisiontsolutions.com',
            to: process.env.ORDER_EMAIL,
            subject: `PAID ${isSub ? '(sub) ' : ''}order ${m.orderId || s.id} — €${total}`,
            text: summary
          })
        });
      } catch (err) {
        console.error('Email failed (order still confirmed):', err);
      }
    }
  }

  return res.status(200).json({ received: true });
};
