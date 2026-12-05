import { Link } from '@/navigation';
import { ChevronRight } from 'lucide-react';
import JsonLd from './JsonLd';
import { SITE_URL } from '@/config/site';

export interface Crumb {
  name: string;
  /** Locale'siz yol, ör. "/blog" */
  href: string;
}

export default function Breadcrumbs({ items, locale = 'tr' }: { items: Crumb[]; locale?: string }) {
  const all: Crumb[] = [{ name: 'Ana Sayfa', href: '/' }, ...items];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}/${locale}${c.href === '/' ? '' : c.href}`,
    })),
  };

  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label="Sayfa yolu" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-white/40">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-slate-700 dark:text-white/70 font-medium line-clamp-1">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="hover:text-[#E35205] transition-colors">
                      {c.name}
                    </Link>
                    <ChevronRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
