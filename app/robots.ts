import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/", "/login/", "/register/", "/my-bookings/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
