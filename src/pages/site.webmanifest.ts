import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";

export const GET: APIRoute = () => {
  const manifest = {
    name: siteConfig.site.name,
    short_name: siteConfig.site.shortName ?? siteConfig.site.name,
    start_url: "/",
    display: siteConfig.seo.manifest.display,
    background_color: siteConfig.seo.manifest.backgroundColor,
    theme_color: siteConfig.seo.themeColor,
    icons: siteConfig.seo.manifest.icons,
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
    },
  });
};
