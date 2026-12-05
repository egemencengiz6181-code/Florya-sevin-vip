import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/navigation';
import { ArrowRight, Clock } from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import JsonLd from '@/components/shared/JsonLd';
import { posts, formatDateTR } from '@/content/blog';
import { site, SITE_URL } from '@/config/site';
import { pageMeta } from '@/lib/seo';

const TITLE = 'Eğitim Blogu: LGS, YKS ve Dershane Rehberi | Florya Sevinç VİP';
const DESC =
  "Florya ve Bakırköy'deki öğrenci ve veliler için LGS hazırlık, YKS (TYT-AYT) çalışma programları ve dershane seçimi üzerine uzman rehber yazılar.";

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: '/blog' });

export default function BlogIndexPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${site.brandName} Eğitim Blogu`,
    url: `${SITE_URL}/tr/blog`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE_URL}/tr/blog/${p.slug}`,
      datePublished: p.datePublished,
    })),
  };

  return (
    <div className="min-h-screen pt-36 md:pt-44 pb-24">
      <JsonLd data={ld} />
      <div className="max-w-6xl mx-auto px-6">
        <Breadcrumbs items={[{ name: 'Blog', href: '/blog' }]} />
        <header className="mb-14 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E35205] mb-4">Eğitim Blogu</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            LGS, YKS ve Dershane Rehberi
          </h1>
          <p className="mt-5 text-lg text-slate-500 dark:text-white/50 font-light leading-relaxed">
            Florya, Yeşilköy ve Bakırköy&apos;deki öğrenci ve velilere sınav hazırlığında yol gösteren rehber yazılar.
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article
              key={p.slug}
              className="group flex flex-col rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:border-[#E35205]/40 transition-colors"
            >
              <Link href={`/blog/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden="true">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/40 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#E35205]/10 text-[#E35205] font-semibold">{p.category}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{p.readingMinutes} dk</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug mb-3">
                  <Link href={`/blog/${p.slug}`} className="hover:text-[#E35205] transition-colors">
                    {p.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 dark:text-white/50 leading-relaxed mb-6 flex-1">{p.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-slate-400 dark:text-white/30">
                  <time dateTime={p.datePublished}>{formatDateTR(p.datePublished)}</time>
                  <Link href={`/blog/${p.slug}`} className="inline-flex items-center gap-1 font-semibold text-[#E35205]">
                    Devamını oku <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
