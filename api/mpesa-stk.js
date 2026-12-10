
import { BASE, getToken, getTimestamp, getPassword } from "../lib/mpesa.js";

function cleanPhone(input) {
  let p = String(input || "").replace(/[\s+-]/g, "");
  if (p.startsWith("0")) p = "254" + p.slice(1);
  return /^254[17]\d{8}$/.test(p) ? p : null;
}

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") return res.status(405).end();
    const { phone, amount, reference } = req.body || {};
    const msisdn = cleanPhone(phone);
    const amt = Math.round(Number(amount));
    if (!msisdn) return res.status(400).json({ error: "Enter a valid Safaricom number, like 0712345678" });
    if (!amt || amt < 1 || amt > 150000) return res.status(400).json({ error: "Enter an amount between 1 and 150,000" });

    const timestamp = getTimestamp();
    const token = await getToken();
    const shortcode = process.env.MPESA_SHORTCODE;

    const r = await fetch(`${BASE}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: getPassword(timestamp),
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amt,
        PartyA: msisdn,
        PartyB: shortcode,
        PhoneNumber: msisdn,
        CallBackURL: process.env.MPESA_CALLBACK_URL || "https://hisanii.vercel.app/api/mpesa-callback",
        AccountReference: String(reference || "Hisani").slice(0, 12),
        TransactionDesc: "Donation",
      }),
    });

    const data = await r.json().catch(() => ({}));
    if (!r.ok || data.ResponseCode !== "0") {
      console.error("STK error", r.status, JSON.stringify(data));
      return res.status(500).json({ error: data.errorMessage || data.ResponseDescription || "Could not start the payment" });
    }
    res.json({ checkoutRequestId: data.CheckoutRequestID, message: data.CustomerMessage });
  } catch (e) {
    console.error("STK crash", e);
    res.status(500).json({ error: "Something went wrong starting the payment" });
  }
}
