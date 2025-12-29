import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/"],
      },
    ],
    sitemap: "https://lyrainspire.vercel.app/sitemap.xml",
    host: "https://lyrainspire.vercel.app",
  };
}
