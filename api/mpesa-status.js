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
    console.log("STK query", JSON.stringify(data));

    if (data.ResultCode === undefined) return res.json({ status: "pending" });

    const code = String(data.ResultCode);
    if (code === "0") return res.json({ status: "success" });
    if (code === "4999") return res.json({ status: "pending" }); // still processing
    return res.json({ status: "failed", message: data.ResultDesc });
  } catch (e) {
    console.error("Status crash", e);
    res.json({ status: "pending" });
  }
}
