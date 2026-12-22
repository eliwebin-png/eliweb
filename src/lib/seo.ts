import type { Metadata } from 'next';

const FALLBACK_SITE_URL = 'https://eliweb.in';

export function getSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.NEXTAUTH_URL,
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    const cleaned = raw.trim().replace(/\/$/, '');
    if (!cleaned) continue;
    // Never emit localhost URLs into public Open Graph / canonical / sitemap metadata
    if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleaned)) {
      continue;
    }
    return cleaned;
  }

  return FALLBACK_SITE_URL;
}

export const DEFAULT_OG_IMAGE_PATH = '/og-image.webp';

export function getAbsoluteOgImageUrl(imagePath?: string | null): string {
  const siteUrl = getSiteUrl();
  const trimmed = imagePath?.trim();
  if (
    !trimmed ||
    trimmed === '/eliweb-logo.png' ||
    trimmed === '/eliweb-logo.webp' ||
    trimmed === '/og-image.png' ||
    trimmed === '/og-image.jpg' ||
    trimmed.startsWith('data:')
  ) {
    return `${siteUrl}${DEFAULT_OG_IMAGE_PATH}`;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${siteUrl}${normalized}`;
}

function inferOgImageType(url: string): 'image/png' | 'image/jpeg' | 'image/webp' {
  const clean = url.split('?')[0].toLowerCase();
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg';
  if (clean.endsWith('.png')) return 'image/png';
  return 'image/webp';
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: 'website' | 'article';
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
}: BuildPageMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = normalizedPath === '/' ? siteUrl : `${siteUrl}${normalizedPath}`;
  const ogImageUrl = getAbsoluteOgImageUrl(image);

  const isDefaultOg = ogImageUrl.split('?')[0].toLowerCase().endsWith('/og-image.webp');

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type,
      locale: 'en_US',
      url: canonicalUrl,
      siteName: 'EliWeb.in',
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl.startsWith('https://') ? ogImageUrl : undefined,
          width: isDefaultOg ? 1672 : 1200,
          height: isDefaultOg ? 941 : 630,
          type: inferOgImageType(ogImageUrl),
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
      creator: '@eliweb_in',
    },
  };
}
