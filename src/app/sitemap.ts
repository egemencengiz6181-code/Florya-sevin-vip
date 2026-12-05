import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';
import { SERVICE_SLUGS } from '@/config/services';
import { posts } from '@/content/blog';

type Entry = MetadataRoute.Sitemap[number];

function entry(path: string, priority: number, changeFrequency: Entry['changeFrequency'], lastModified: Date): Entry {
  return {
    url: `${SITE_URL}/tr${path}`,
    lastModified,
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: Entry[] = [
    entry('', 1.0, 'weekly', now),
    entry('/services', 0.9, 'monthly', now),
    entry('/contact', 0.9, 'yearly', now),
    entry('/about', 0.7, 'yearly', now),
    entry('/rehberlik', 0.7, 'monthly', now),
    entry('/references', 0.6, 'monthly', now),
    entry('/blog', 0.7, 'weekly', now),
  ];

  const services: Entry[] = SERVICE_SLUGS.map((slug) =>
    entry(`/services/${slug}`, ['8-sinif', '12-sinif', 'mezun'].includes(slug) ? 0.9 : 0.8, 'monthly', now)
  );

  const blog: Entry[] = posts.map((p) => entry(`/blog/${p.slug}`, 0.7, 'monthly', new Date(p.dateModified)));

  const legal: Entry[] = ['/kvkk-aydinlatma-metni', '/gizlilik-politikasi', '/cerez-politikasi'].map((p) =>
    entry(p, 0.3, 'yearly', now)
  );

  return [...core, ...services, ...blog, ...legal];
}
