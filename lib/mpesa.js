export const BASE = process.env.MPESA_BASE_URL || "https://sandbox.safaricom.co.ke";

export async function getToken() {
  const auth = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString("base64");
  const r = await fetch(`${BASE}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  if (!r.ok) throw new Error("Could not get M-Pesa token (" + r.status + ")");
  const data = await r.json();
  return data.access_token;
}

export function getTimestamp() {
  const d = new Date(Date.now() + 3 * 60 * 60 * 1000); // Nairobi time
  const p = (n) => String(n).padStart(2, "0");
  return (
    d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) +
    p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds())
  );
}

export function getPassword(timestamp) {
  return Buffer.from(
    process.env.MPESA_SHORTCODE + process.env.MPESA_PASSKEY + timestamp
  ).toString("base64");
}
