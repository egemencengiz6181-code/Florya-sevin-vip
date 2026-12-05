import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Link } from '@/navigation';
import { Clock, Phone, MessageCircle } from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import JsonLd from '@/components/shared/JsonLd';
import { posts, getPost, formatDateTR, type Block } from '@/content/blog';
import { locales } from '@/config/locales';
import { site, SITE_URL } from '@/config/site';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const base = pageMeta({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: 'article',
    image: { url: `${SITE_URL}${post.image.src}`, width: post.image.width, height: post.image.height, alt: post.image.alt },
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      section: post.category,
      tags: post.keywords,
    },
  };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case 'p':
      return <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
    case 'h2':
      return <h2 key={i}>{b.text}</h2>;
    case 'h3':
      return <h3 key={i}>{b.text}</h3>;
    case 'ul':
      return (
        <ul key={i}>
          {b.items.map((it, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: it }} />
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={i}>
          {b.items.map((it, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: it }} />
          ))}
        </ol>
      );
    case 'quote':
      return <blockquote key={i}>{b.text}</blockquote>;
    case 'cta':
      return (
        <aside key={i} className="not-prose my-10 rounded-3xl border border-[#E35205]/25 bg-[#E35205]/[0.06] p-6 sm:p-8">
          <p className="text-xl font-bold text-slate-900 dark:text-white mb-2">{b.title}</p>
          <p className="text-sm text-slate-600 dark:text-white/60 mb-5 leading-relaxed">{b.text}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${site.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E35205] hover:bg-[#A03500] !text-white !no-underline font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" /> {site.phoneDisplay}
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#E35205]/40 !text-[#E35205] !no-underline font-semibold text-sm hover:bg-[#E35205]/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp ile yazın
            </a>
          </div>
        </aside>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/tr/blog/${post.slug}`;
  const related = posts.filter((p) => p.slug !== post.slug);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: [`${SITE_URL}${post.image.src}`],
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    inLanguage: 'tr-TR',
    keywords: post.keywords.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: site.brandName, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="min-h-screen pt-36 md:pt-44 pb-24">
      <JsonLd data={[articleLd, faqLd]} />
      <article className="max-w-3xl mx-auto px-6">
        <Breadcrumbs items={[{ name: 'Blog', href: '/blog' }, { name: post.title, href: `/blog/${post.slug}` }]} />

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-white/40 mb-5">
            <span className="px-2.5 py-1 rounded-full bg-[#E35205]/10 text-[#E35205] font-semibold">{post.category}</span>
            <time dateTime={post.datePublished}>{formatDateTR(post.datePublished)}</time>
            <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{post.readingMinutes} dk okuma</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
            {post.title}
          </h1>
          <p className="mt-5 text-lg text-slate-500 dark:text-white/50 font-light leading-relaxed">{post.excerpt}</p>
        </header>

        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-12 border border-black/5 dark:border-white/10">
          <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
        </div>

        <div className="blog-content">
          {post.content.map(renderBlock)}

          <h2>Sıkça Sorulan Sorular</h2>
          {post.faq.map((f, i) => (
            <div key={i}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        <footer className="mt-12 pt-8 border-t border-black/10 dark:border-white/10 text-sm text-slate-500 dark:text-white/40">
          <p>
            Bu yazı <strong className="text-slate-700 dark:text-white/70">{site.legalName}</strong> eğitim ekibi tarafından hazırlanmıştır.
            Adres: {site.address.full}
          </p>
        </footer>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="max-w-3xl mx-auto px-6 mt-16">
          <h2 id="related-heading" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            İlgili Yazılar
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/blog/${r.slug}`}
                  className="block h-full rounded-2xl border border-black/10 dark:border-white/10 p-5 hover:border-[#E35205]/40 transition-colors"
                >
                  <span className="text-xs font-semibold text-[#E35205]">{r.category}</span>
                  <span className="mt-2 block font-semibold text-slate-900 dark:text-white leading-snug">{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
