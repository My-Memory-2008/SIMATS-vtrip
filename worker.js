export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Proxy API calls to admission.saveetha.com
    if (url.pathname === "/api/proxy") {
      const targetUrl = url.searchParams.get("url");

      if (!targetUrl || !targetUrl.startsWith("https://admission.saveetha.com")) {
        return new Response(JSON.stringify({ error: "Invalid or missing target URL" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      const forwardHeaders = new Headers(request.headers);
      forwardHeaders.delete("Host");
      forwardHeaders.set("Origin", "https://admission.saveetha.com");
      forwardHeaders.set("Referer", "https://admission.saveetha.com");

      const response = await fetch(targetUrl, {
        method: request.method,
        headers: forwardHeaders,
        body: request.method !== "GET" && request.method !== "HEAD" ? await request.text() : undefined,
      });

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    }

    // 2. Serve local static files from /public
    const assetResponse = await env.ASSETS.fetch(request);

    // 3. Option B Fallback: If a JS/CSS asset is missing locally (404), fetch it from Saveetha
    if (assetResponse.status === 404 && url.pathname.startsWith("/assets/")) {
      return fetch("https://admission.saveetha.com" + url.pathname);
    }

    return assetResponse;
  },
};
