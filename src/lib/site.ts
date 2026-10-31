export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "Chaitanya";

export const siteDescription =
  "Chaitanya is a full stack developer building high-traffic web products end to end — 200K+ peak-day visitors on Redis, 20K+ records on PostgreSQL, and live platforms on Next.js.";
