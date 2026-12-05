import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { pageMeta } from '@/lib/seo';
import { isServiceSlug } from '@/config/services';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });
  return pageMeta({
    title: t('meta_title'),
    description: t('meta_description'),
    path: `/services/${slug}`,
  });
}

export default function ServiceSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
