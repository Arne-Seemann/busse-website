import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";
import { services } from "../content/services";

const staticIndexableRoutes = ["/", "/leistungen", "/ueber-uns", "/maschinenpark", "/partner", "/karriere", "/kontakt"];

const toAbsoluteUrl = (path: string) => new URL(path, siteConfig.site.url).toString();
const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = () => {
  const routes = [
    ...staticIndexableRoutes,
    ...services.map((service) => `/leistungen/${service.slug}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => `  <url>\n    <loc>${escapeXml(toAbsoluteUrl(route))}</loc>\n  </url>`)
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};