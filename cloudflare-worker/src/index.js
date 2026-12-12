const ALLOWED_PREFIXES = ["data/", "geo/", "ibge/"];
const ALLOWED_ORIGIN = "https://lucasmmonte0705-maker.github.io";

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    const headers = new Headers({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Range, If-None-Match",
      "Access-Control-Expose-Headers": "ETag, Content-Length, Cache-Control",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers });
    }

    const url = new URL(request.url);
    let key;
    try {
      key = decodeURIComponent(url.pathname.replace(/^\/+/, ""));
    } catch {
      return new Response("Bad path", { status: 400, headers });
    }
    if (!key || key.split("/").some(part => part === "..") ||
        !ALLOWED_PREFIXES.some(prefix => key.startsWith(prefix))) {
      return new Response("Not found", { status: 404, headers });
    }

    // O cache de borda reduz leituras repetidas no R2. A URL do objeto é
    // imutável durante cada versão do pacote; max-age curto permite atualizações.
    const cacheKey = new Request(url.origin + "/" + key, { method: "GET" });
    const cache = caches.default;
    if (request.method === "GET") {
      const cached = await cache.match(cacheKey);
      if (cached) return new Response(cached.body, { status: cached.status, headers: cached.headers });
    }

    const object = await env.DATA.get(key);
    if (!object) return new Response("Not found", { status: 404, headers });

    object.writeHttpMetadata(headers);
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
    headers.set("ETag", object.httpEtag);
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", key.endsWith(".json.gz") ? "application/gzip" :
        key.endsWith(".json") ? "application/json" :
        key.endsWith(".csv") ? "text/csv; charset=utf-8" : "application/octet-stream");
    }
    const response = new Response(request.method === "HEAD" ? null : object.body, {
      status: 200,
      headers
    });
    if (request.method === "GET") ctx.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  }
};
