export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" || request.method === "HEAD") {
      if (/\.html$/i.test(url.pathname)) {
        let cleanPath = url.pathname.replace(/\.html$/i, "");
        if (cleanPath === "/index" || cleanPath === "") cleanPath = "/";
        return Response.redirect(new URL(cleanPath + url.search, url.origin), 301);
      }
    }

    const response = await env.ASSETS.fetch(request);

    // Ensure crawlers receive explicit, correct MIME types for SEO files.
    if (url.pathname === "/sitemap.xml" || url.pathname === "/robots.txt") {
      const headers = new Headers(response.headers);
      headers.set(
        "Content-Type",
        url.pathname === "/sitemap.xml"
          ? "application/xml; charset=utf-8"
          : "text/plain; charset=utf-8"
      );
      headers.set("X-Content-Type-Options", "nosniff");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }

    return response;
  }
};
