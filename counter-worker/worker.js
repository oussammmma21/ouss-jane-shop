const DEFAULT_ORIGIN = "https://ouss-jane-shop.vercel.app";
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|pinterest|vercel|headless|lighthouse|monitor|curl|wget|python-requests|axios|go-http/i;
function corsHeaders(origin) {
  let allow = DEFAULT_ORIGIN;
  if (origin && (origin === DEFAULT_ORIGIN || origin.endsWith(".vercel.app") || origin.indexOf("http://localhost") === 0)) {
    allow = origin;
  }
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function jsonResponse(obj, extra, status) {
  const headers = Object.assign({ "Content-Type": "application/json", "Cache-Control": "no-store" }, extra || {});
  return new Response(JSON.stringify(obj), { status: status || 200, headers: headers });
}
function londonDay(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
}
function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/[^A-Za-z0-9._\/-]/g, "").slice(0, max);
}
async function readJson(request) {
  try {
    const text = await request.text();
    if (!text || text.length > 2000) return null;
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request.headers.get("Origin") || "");
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (url.pathname === "/health") {
      return jsonResponse({ ok: true, day: londonDay(new Date()) }, cors);
    }
    if (url.pathname === "/e" && request.method === "POST") {
      const body = await readJson(request);
      if (!body) return jsonResponse({ ok: false }, cors, 400);
      let kind = "";
      if (body.t === "pv") kind = "pv";
      if (body.t === "click") kind = "click";
      if (!kind) return jsonResponse({ ok: false }, cors, 400);
      const ua = request.headers.get("User-Agent") || "";
      if (BOT.test(ua)) return jsonResponse({ ok: true, skipped: "bot" }, cors);
      const path = clean(body.p, 120) || "/";
      const pid = clean(body.pid, 60);
      const vid = clean(body.v, 40) || "unknown";
      const now = Date.now();
      await env.DB.prepare("INSERT INTO events (ts, day, kind, path, pid, vid) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(now, londonDay(new Date(now)), kind, path, pid, vid)
        .run();
      return jsonResponse({ ok: true }, cors);
    }
    if (url.pathname === "/stats" && request.method === "POST") {
      const body = await readJson(request);
      const pw = body && typeof body.pw === "string" ? body.pw : "";
      const expected = env.ADMIN_SHA || "";
      const got = pw ? await sha256Hex(pw) : "";
      if (!expected || got !== expected) {
        await new Promise(function (r) { setTimeout(r, 600); });
        return jsonResponse({ ok: false, error: "auth" }, cors, 401);
      }
      const days = await env.DB.prepare("SELECT day, COUNT(DISTINCT vid) AS visitors, COALESCE(SUM(CASE WHEN kind='pv' THEN 1 ELSE 0 END),0) AS views, COALESCE(SUM(CASE WHEN kind='click' THEN 1 ELSE 0 END),0) AS clicks FROM events GROUP BY day ORDER BY day DESC LIMIT 60").all();
      const products = await env.DB.prepare("SELECT pid, COALESCE(SUM(CASE WHEN kind='pv' THEN 1 ELSE 0 END),0) AS views, COALESCE(SUM(CASE WHEN kind='click' THEN 1 ELSE 0 END),0) AS clicks FROM events WHERE pid IS NOT NULL AND pid <> '' GROUP BY pid ORDER BY views DESC, clicks DESC LIMIT 200").all();
      const totals = await env.DB.prepare("SELECT COUNT(DISTINCT vid) AS visitors, COALESCE(SUM(CASE WHEN kind='pv' THEN 1 ELSE 0 END),0) AS views, COALESCE(SUM(CASE WHEN kind='click' THEN 1 ELSE 0 END),0) AS clicks, MIN(day) AS since FROM events").all();
      return jsonResponse({ ok: true, days: days.results || [], products: products.results || [], totals: (totals.results && totals.results[0]) || {} }, cors);
    }
    return jsonResponse({ ok: false, error: "not found" }, cors, 404);
  }
};
