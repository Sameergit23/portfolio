import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

/** /robots.txt: everything may be crawled except the styleguide and the API; links the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/styleguide", "/api"] },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
