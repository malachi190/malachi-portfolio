const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const siteOrigin = new URL(configuredUrl).origin;

export function absoluteSiteUrl(path: string) {
  return new URL(path, siteOrigin).toString();
}
