# Stripe Checkout + Subscription + Quote form — Setup Guide

This adds to your existing static site:
1. **Stripe Checkout** — one-off hardware payment (iDeal, Bancontact, card, Apple/Google Pay)
2. **Monthly subscription** — for GPS trackers/bundles, billed monthly per vehicle (NL, in EUR)
3. **Quote request form** — on the Pricing page, emailed to you

Your site stays a static site — it is NOT Next.js. You only add the `api/`
folder (three small serverless functions that run free on Vercel) plus the
config files. Everything is already wired into the HTML/JS.

---

## What's in the package

```
pts-site/                         ← your whole site
  api/
    create-checkout.js            ← creates the Stripe payment + subscription
    stripe-webhook.js             ← confirms paid orders, emails you
    request-quote.js              ← receives the quote form, emails you
  package.json                    ← tells Vercel to install Stripe
  vercel.json
  .gitignore
  ...all your existing .html, shop.js, styles.css, images...
```

Everything is already in place. You deploy the folder and set a few secret
keys. No code editing needed.

---

## STEP 1 — Deploy to Vercel

If the site is already on Vercel, just redeploy with these files.
Otherwise: create a free account at https://vercel.com, **Add New → Project**,
import the `pts-site` folder (Framework preset: **Other**), and deploy.
Vercel reads `package.json` and installs Stripe for the functions.

Connect your real domain later under **Project → Settings → Domains**.

---

## STEP 2 — Stripe keys & payment methods

1. Log in at https://dashboard.stripe.com (Test mode ON while testing).
2. **Developers → API keys** → copy your **Secret key** (`sk_...`).
3. **Settings → Payment methods** → enable iDeal, Bancontact, Cards,
   Apple Pay, Google Pay. (Apple Pay needs domain verification — Stripe
   walks you through it once the site is on your real domain.)

---

## STEP 3 — Environment variables in Vercel

**Project → Settings → Environment Variables.** Add:

| Name                    | Value                                              |
|-------------------------|----------------------------------------------------|
| `STRIPE_SECRET_KEY`     | your `sk_...` key                                  |
| `SITE_URL`              | `https://precisiontsolutions.com` (your real URL)  |
| `STRIPE_WEBHOOK_SECRET` | from Step 4 (`whsec_...`) — add it then            |
| `ORDER_EMAIL`           | `info@precisiontsolutions.com` (optional, for mail)|
| `RESEND_API_KEY`        | optional — see "Order emails" below                |

Redeploy after adding/changing variables.

> ⚠️ Enter these keys yourself in the Vercel dashboard. They're secret
> credentials and should only ever be typed into Stripe/Vercel directly,
> never into code or chat.

---

## STEP 4 — Webhook (confirms paid orders & subscriptions)

1. Stripe → **Developers → Webhooks → Add endpoint**.
2. URL: `https://precisiontsolutions.com/api/stripe-webhook`
3. Event: **`checkout.session.completed`**
4. Add endpoint, copy the **Signing secret** (`whsec_...`), put it in Vercel
   as `STRIPE_WEBHOOK_SECRET`, redeploy.

---

## STEP 5 — Test

1. Test mode ON, use your `sk_test_...` key in Vercel.
2. Add a tracker to the cart → checkout → Pay. Test card:
   `4242 4242 4242 4242`, any future expiry, any CVC.
3. You should land on `order-confirmed.html`, and in Stripe see:
   - a **one-off payment** for the hardware, and
   - a **subscription** under Billing → Subscriptions for the monthly fee.
4. Switch to live keys + live webhook secret when happy, redeploy.

---

## How the subscription works

- **Hardware** is a one-time charge (appears on the first invoice).
- **GPS trackers & the 2 GPS bundles** also create a **monthly subscription**,
  priced per vehicle using your tiers:
  - NL: 1–10 = €6,90 · 11–100 = €5,90 · 100+ = €4,90 (per vehicle / month)
  - The tier is applied **per product** on its own quantity.
- **OBD decoys and dashcams** have NO subscription — they're one-off only.

**Curaçao (XCG):** Stripe can't bill recurring charges in XCG, so for the CW
market the hardware is charged in EUR and the agreed XCG monthly amount is
saved in the order's metadata (and emailed to you) so you can bill it locally
via Rental Tracker. The NL market is billed fully automatically by Stripe.

---

## Quote form

The "Request a personal quote" form on `pricing.html` posts to
`/api/request-quote`, which emails you the lead (if `RESEND_API_KEY` +
`ORDER_EMAIL` are set) or logs it in Vercel otherwise. No Stripe involved.

---

## Order / quote emails (optional)

Sign up free at https://resend.com, verify your domain, put the API key in
Vercel as `RESEND_API_KEY` and set `ORDER_EMAIL`. Without this, payments and
quotes still work — you just read them in the Stripe Dashboard / Vercel logs
instead of your inbox.

---

## Keep prices in sync

The trusted prices live server-side in `api/create-checkout.js`
(`PRODUCT_PRICES` and the `SUB_TIERS`). They currently match `shop.js`. If you
ever change a hardware price or a monthly tier in `shop.js`, change it in
`create-checkout.js` too — the server must never trust amounts from the
browser.

---

## Troubleshooting

- **"Could not create checkout session"** → check `STRIPE_SECRET_KEY` is set
  and you redeployed.
- **Paid but no confirmation/email** → webhook secret or URL wrong; check
  Developers → Webhooks for failed deliveries.
- **No subscription created** → make sure the cart had a tracker/bundle and
  the market was NL (CW is billed locally by design).
- **Apple Pay missing** → finish domain verification on your real domain.
