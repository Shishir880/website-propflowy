import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private/", "/api/", "/admin/", "/thank-you"],
    },
    sitemap: "https://propflowy.com/sitemap.xml",
    host: "https://propflowy.com",
  };
}
