// ─────────────────────────────────────────────────────────────────────────
//  /api/request-quote.js   —   Vercel Serverless Function
// ─────────────────────────────────────────────────────────────────────────
//
//  Receives the "Request a personal quote" form from pricing.html and emails
//  it to you. No payment, no Stripe — just a lead notification.
//
//  ENV VARS (set in Vercel):
//    ORDER_EMAIL     — where quote requests are sent (e.g. info@precisiontsolutions.com)
//    RESEND_API_KEY  — (optional) for sending email via Resend (https://resend.com)
//
//  If RESEND_API_KEY is not set, the request is logged (visible in Vercel logs)
//  and the form still shows the success message to the customer.
// ─────────────────────────────────────────────────────────────────────────

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.SITE_URL || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { name, company, email, phone, product, quantity, installation, message } = body || {};

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const summary =
`NEW QUOTE REQUEST

Name:        ${name}
Company:     ${company || '-'}
Email:       ${email}
Phone:       ${phone || '-'}

Product:     ${product || '(not specified)'}
Vehicles:    ${quantity || '-'}
Installation:${' '}${installation || '-'}

Message:
${message || '-'}`;

    console.log(summary);

    if (process.env.RESEND_API_KEY && process.env.ORDER_EMAIL) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'quotes@precisiontsolutions.com',
          to: process.env.ORDER_EMAIL,
          reply_to: email,
          subject: `Quote request — ${name}${company ? ' (' + company + ')' : ''}`,
          text: summary
        })
      });
      if (!r.ok) console.error('Resend failed', await r.text());
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Quote error:', err);
    return res.status(500).json({ error: 'Could not send quote request' });
  }
};
