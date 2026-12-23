import type { MetadataRoute } from "next";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vanguard.app"
).replace(/\/$/, "");

const PUBLIC_ROUTES = [
  "",
  "/grants",
  "/verification",
  "/news",
  "/projects",
  "/community",
  "/contributor",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PUBLIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
