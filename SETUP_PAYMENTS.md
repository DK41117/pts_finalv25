# SETUP: Payments & Order Emails

This document explains how to go from a **working checkout UI** to a
**real working online webshop** where customers can pay directly.

There are **two steps** — you can do step 1 today (15 minutes),
step 2 whenever you're ready.

---

## Step 1 — Enable order emails (5-15 min, free)

Right now, orders are **not** automatically delivered to your inbox.
To enable that, use **Formspree** (free up to 50 orders/month).

### What it does
- Customer clicks "Pay Securely" on checkout
- Order is emailed directly to `info@precisiontsolutions.com`
- Customer gets an automatic confirmation email
- You manually forward the order to Rental Tracker (as you do today)

### How to set it up

1. Go to **https://formspree.io** and create a free account with
   `info@precisiontsolutions.com`.
2. Click **"+ New Form"** and name it *"PTS Orders"*.
3. You'll get an endpoint URL like:
   `https://formspree.io/f/xyzabcde`
4. Open **`checkout.html`** in a text editor and find this line:

   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_ME';
   ```

5. Replace `REPLACE_ME` with your endpoint code, for example:

   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyzabcde';
   ```

6. In Formspree under *"Settings → Notifications"* enable email
   notifications so customers also receive confirmations.
7. In *"Settings → Autoreply"* create a nice confirmation email
   for the customer. Example:

   > Hi {{customer_name}},
   >
   > Thank you for your order at Precision Tech Solutions!
   >
   > **Order number:** {{orderId}}
   > **Total:** {{total}}
   > **Products:** {{items_summary}}
   >
   > We'll confirm stock and forward your order to our supplier.
   > Shipping follows within 1-2 business days (NL) or a few
   > business days (CW).
   >
   > Questions? Send a WhatsApp to +599 9 665 5017.
   >
   > Best regards,
   > Precision Tech Solutions

8. Re-upload your site to your hosting. Done.

**Test:** place a test order. Within 1 minute it should land
in `info@precisiontsolutions.com`.

---

## Step 2 — Real direct online payments (Mollie)

After this, customers can **pay directly** with iDeal, Bancontact,
credit card, Apple Pay and Google Pay without you having to send
an invoice first.

For real online payments you need three things:

1. A **Mollie account** (free, 1.8% + €0.25 per iDeal transaction)
2. A **serverless function** that creates the Mollie payment
3. A **small change** in `checkout.html`

### Option A — DIY (needs a developer, ~2 hours of work)

**What you'll need:**
- Mollie account with merchant verification (CoC + bank account)
- Hosting with serverless support (Cloudflare Workers, Vercel, Netlify — free tiers)
- A developer or someone comfortable with APIs

**What needs building:**

1. **Create Mollie account**
   - https://www.mollie.com/dashboard/signup
   - Activate iDeal, Bancontact, Cards, Apple Pay and Google Pay
   - For Apple Pay: domain verification (Mollie has docs for this)
   - Copy your `API key` (live key)

2. **Build a serverless function** (e.g. Cloudflare Workers — free):
   ```javascript
   // worker.js
   export default {
     async fetch(request, env) {
       if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
       const { items, customer, payment, total, orderId } = await request.json();

       const mollie = await fetch('https://api.mollie.com/v2/payments', {
         method: 'POST',
         headers: {
           'Authorization': `Bearer ${env.MOLLIE_API_KEY}`,
           'Content-Type': 'application/json'
         },
         body: JSON.stringify({
           amount: { currency: 'EUR', value: total },
           description: `PTS order ${orderId}`,
           redirectUrl: `https://precisiontsolutions.com/order-confirmed.html?id=${orderId}`,
           webhookUrl: `https://api.precisiontsolutions.com/mollie-webhook`,
           method: payment, // 'ideal', 'bancontact', 'creditcard', 'applepay'
           metadata: { orderId, items, customer }
         })
       });
       const data = await mollie.json();
       return new Response(JSON.stringify({ checkoutUrl: data._links.checkout.href }), {
         headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
       });
     }
   }
   ```

3. **Update `checkout.html`** — replace the form submit handler:
   ```javascript
   const resp = await fetch('https://YOUR-WORKER-URL/create-payment', {
     method: 'POST', headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ items, customer, payment, total, orderId })
   });
   const { checkoutUrl } = await resp.json();
   location.href = checkoutUrl;  // Customer goes to Mollie's hosted checkout
   ```

4. **Create a webhook** for `/mollie-webhook` that checks payment status
   and marks the order as paid.

### Option B — No-code via Snipcart (~$20/month, 1 hour setup)

**Snipcart** replaces your entire cart + checkout with a drop-in widget.
Works on static sites without a backend.

- https://snipcart.com — €20/month (plus 2% commission)
- Supports iDeal, Bancontact, cards, Apple Pay, Google Pay via Stripe
- No developer needed

**Setup:** add their tags to each page and adjust the buttons.
Snipcart has good docs: https://docs.snipcart.com

### Option C — Migrate to Shopify (~€36/month)

The most robust path if your sales grow. Shopify handles everything:
checkout, payments, inventory, VAT, shipping labels, customer mails,
returns.

You can keep the current design by building a custom Shopify theme
from the HTML/CSS in this folder. A Shopify developer can migrate
this in 1-2 days.

---

## What's ready right now?

✅ Complete checkout page (`checkout.html`) with:
- Contact details form
- Shipping address form (NL, BE, CW, DE, LU, other)
- VAT number field for B2B
- Payment method picker with **all 5 methods** (iDeal, Bancontact, Card, Apple Pay, Google Pay)
- Apple Pay button turns black when selected (Apple design guideline)
- Google Pay button turns blue when selected
- Order summary with live total
- SSL/secure visual confirmation

✅ Order confirmation page (`order-confirmed.html`)
- Shows order number, total, email
- Explains next steps
- Cart automatically cleared

✅ Cart page shows all 5 payment brand logos for trust

✅ Product pages show "Pay securely with: [iDeal][Bancontact][VISA][MC][Apple Pay][Google Pay]"

✅ Order data is automatically formatted in a human-readable email

✅ Full UI/UX complete — only the Formspree endpoint needs to be replaced
to start receiving orders today

✅ **Request Quote button** in nav for customers who prefer a free
appointment over direct purchase. No upfront payment required.

---

## Profit margins applied

All prices have been revised per the margin guidelines:

| Category | Margin | Examples |
|---|---|---|
| OBD / Plug & Play GPS | +35-50% | OBD Connect €179, Plug & Play Dashcam €99 |
| Hardwired GPS | +25-40% | Wired 4G €149, Wired Connect €199 |
| Rental / Fleet Trackers | +30-45% | Relay 4G €169, Trailer €179, Tacho €269 |
| Decoy / Anti-theft | +50-100% | Stealth Compact €229, OBD Decoy VAG €49, Personal €249 |
| Basic Dashcams | +35-60% | Front HD €129 |
| 4G / Fleet Dashcams | +25-45% | Front+Rear 4K €249, 4G Live €399, Multi-Cam €799 |
| Bundles | Save €29-99 | GPS+Dashcam €269 (was €298), Fleet Pro €899 (was €998) |

All prices rounded to clean numbers (€99, €129, €149, €179, €199, €249, etc.).

---

## Questions?

Step 1 (Formspree) can be done in 15 minutes without any tech skills.
For Step 2 (real payments), ask a developer to follow this document.
