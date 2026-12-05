import type { Metadata } from 'next';
import { site, SITE_URL } from '@/config/site';

const DEFAULT_IMAGE = {
  url: `${SITE_URL}/okul/okul.jpeg`,
  width: 1360,
  height: 1020,
  alt: 'Florya Sevinç VİP Dershanesi — Florya, Bakırköy',
};

/**
 * Sayfa metadata'sı üretir: mutlak başlık, canonical (yalnız TR), Open Graph ve Twitter.
 * `path` locale'siz yoldur ("/" | "/about" | "/services/8-sinif").
 */
export function pageMeta({
  title,
  description,
  path,
  keywords,
  type = 'website',
  image,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  image?: { url: string; width: number; height: number; alt: string };
  noindex?: boolean;
}): Metadata {
  const url = `${SITE_URL}/tr${path === '/' ? '' : path}`;
  const img = image ?? DEFAULT_IMAGE;
  return {
    title: { absolute: title },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      languages: { 'tr-TR': url, 'x-default': url },
    },
    openGraph: {
      type,
      locale: 'tr_TR',
      siteName: site.brandName,
      url,
      title,
      description,
      images: [img],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [img.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
