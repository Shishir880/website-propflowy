import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PropFlowy | Real Estate AI Automation & Future PropTech",
    short_name: "PropFlowy",
    description:
      "Audit-first real estate AI automation systems for 60-second buyer response, qualification, viewing booking, and CRM workflow automation.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
