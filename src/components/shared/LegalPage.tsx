import Breadcrumbs from './Breadcrumbs';
import { site } from '@/config/site';

export default function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen pt-36 md:pt-44 pb-24 relative">
      <article className="max-w-3xl mx-auto px-6">
        <Breadcrumbs items={[{ name: title, href: path }]} />
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-sm text-slate-500 dark:text-white/40">
            Veri Sorumlusu: <strong className="text-slate-700 dark:text-white/70">{site.legalName}</strong>
            <br />
            Son güncelleme: {updated}
          </p>
        </header>
        <div className="blog-content legal-content">{children}</div>
      </article>
    </div>
  );
}
