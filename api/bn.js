// Growth Partner Binance relay (Vercel, Singapore). Only forwards to Binance, only with your secret key.
const ALLOWED = ["fapi.binance.com", "api.binance.com", "testnet.binancefuture.com"];
module.exports = async (req, res) => {
  try {
    if (!process.env.PROXY_KEY || req.headers["x-proxy-key"] !== process.env.PROXY_KEY) return res.status(401).json({ error: "unauthorized" });
    const u = new URL(String(req.query.u || ""));
    if (u.protocol !== "https:" || !ALLOWED.includes(u.hostname)) return res.status(400).json({ error: "host not allowed" });
    const method = ["GET", "POST", "DELETE", "PUT"].includes(req.method) ? req.method : "GET";
    const headers = {};
    if (req.headers["x-mbx-apikey"]) headers["X-MBX-APIKEY"] = req.headers["x-mbx-apikey"];
    const r = await fetch(u.toString(), { method, headers });
    const text = await r.text();
    res.status(r.status).setHeader("content-type", "application/json").send(text);
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
};
