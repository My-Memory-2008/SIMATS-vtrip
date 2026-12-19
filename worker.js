export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Handle /api/proxy requests
    if (url.pathname === "/api/proxy") {
      const targetUrl = url.searchParams.get("url");

      if (!targetUrl || !targetUrl.startsWith("https://saveetha.com")) {
        return new Response(JSON.stringify({ error: "Invalid or missing target URL" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      const forwardHeaders = new Headers(request.headers);
      forwardHeaders.delete("Host");
      forwardHeaders.set("Origin", "https://saveetha.com");
      forwardHeaders.set("Referer", "https://saveetha.com");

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

    // 2. Serve static frontend files from /public
    return env.ASSETS.fetch(request);
  },
};
