const FALLBACK_SITE_URL = 'http://localhost:3000';

export const SITE_NAME = 'Wijaya Kitchen';
export const SITE_DESCRIPTION =
  'Explore ingredients and discover meal ideas from TheMealDB with a fast';

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    FALLBACK_SITE_URL
  );
}

export function getAbsoluteUrl(path = '/'): string {
  return new URL(path, getSiteUrl()).toString();
}
