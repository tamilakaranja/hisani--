import { BASE, getToken, getTimestamp, getPassword } from "../lib/mpesa.js";

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") return res.status(405).end();
    const { checkoutRequestId } = req.body || {};
    if (!checkoutRequestId) return res.status(400).json({ error: "Missing id" });

    const timestamp = getTimestamp();
    const token = await getToken();
    const r = await fetch(`${BASE}/mpesa/stkpushquery/v1/query`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        BusinessShortCode: process.env.MPESA_SHORTCODE,
        Password: getPassword(timestamp),
        Timestamp: timestamp,
        CheckoutRequestID: checkoutRequestId,
      }),
    });

    const data = await r.json().catch(() => ({}));
    if (data.ResultCode !== undefined) {
      return res.json({
        status: String(data.ResultCode) === "0" ? "success" : "failed",
        message: data.ResultDesc,
      });
    }
    res.json({ status: "pending" });
  } catch (e) {
    console.error("Status crash", e);
    res.json({ status: "pending" });
  }
}
