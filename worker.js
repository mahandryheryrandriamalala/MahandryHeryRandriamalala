
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      request.method === "GET" ||
      request.method === "HEAD"
    ) {
      if (/\.html$/i.test(url.pathname)) {
        let cleanPath = url.pathname.replace(/\.html$/i, "");

        if (cleanPath === "/index" || cleanPath === "") {
          cleanPath = "/";
        }

        return Response.redirect(
          new URL(cleanPath + url.search, url.origin),
          301
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
