import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/works", priority: 0.9 },
    { path: "/studio", priority: 0.9 },
    { path: "/contact", priority: 0.8 },
    { path: "/legal/aviso-legal", priority: 0.3 },
    { path: "/legal/privacidad", priority: 0.3 },
    { path: "/legal/cookies", priority: 0.3 },
  ];


  return staticRoutes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority,
  }));
}
