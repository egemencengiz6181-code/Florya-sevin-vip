import { Link } from '@/navigation';
import { ArrowRight, MapPin } from 'lucide-react';
import JsonLd from '@/components/shared/JsonLd';
import { posts } from '@/content/blog';
import { site } from '@/config/site';

const faqs = [
  {
    q: "Florya Sevinç VİP Dershanesi nerede?",
    a: `Kurumumuz ${site.address.full} adresindedir. Florya, Şenlikköy, Yeşilköy, Yeşilyurt, Basınköy ve Ataköy'den Marmaray ve Florya Caddesi'ndeki toplu taşıma hatlarıyla kolayca ulaşılabilir.`,
  },
  {
    q: 'Hangi sınıflara ve sınavlara hazırlık veriyorsunuz?',
    a: '5, 6, 7 ve 8. sınıf öğrencilerine LGS; 9, 10, 11, 12. sınıf ve mezun öğrencilere YKS (TYT-AYT) hazırlık programları sunuyoruz. Ayrıca birebir özel ders ve deneme kulübü programlarımız bulunmaktadır.',
  },
  {
    q: 'Florya Sevinç VİP’in yasal unvanı nedir?',
    a: `Kurumumuzun yasal unvanı “${site.legalName}”dur ve ${site.parentOrganization.name} bünyesinde faaliyet göstermektedir.`,
  },
  {
    q: 'Ücretsiz ön görüşme ve seviye belirleme yapıyor musunuz?',
    a: `Evet. ${site.phoneDisplay} numaralı telefondan, WhatsApp'tan veya sitemizdeki formdan randevu alarak ücretsiz ön görüşme ve seviye belirleme yaptırabilirsiniz.`,
  },
];

export default function LocalSeoSection() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <section className="py-20 md:py-28 relative" aria-labelledby="local-seo-heading">
      <JsonLd data={faqLd} />
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E35205] mb-4">Florya · Yeşilköy · Bakırköy</p>
            <h2 id="local-seo-heading" className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mb-6">
              Florya&apos;nın butik LGS ve YKS dershanesi
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-white/60 leading-relaxed">
              <p>
                <strong className="text-slate-800 dark:text-white/80">{site.brandName}</strong>, Şenlikköy&apos;de Florya Caddesi
                üzerinde; Florya, Yeşilköy, Yeşilyurt, Basınköy, Ataköy ve tüm Bakırköy bölgesindeki öğrencilere hizmet veren
                bir özel öğretim kursudur. Küçük sınıflar, haftalık deneme ve analiz, birebir ders ve bireysel rehberlik ile
                her öğrenciyi hedef lisesine ve üniversitesine hazırlıyoruz.
              </p>
              <p>
                <Link href="/services/8-sinif" className="text-[#E35205] font-medium hover:underline">Florya LGS kursu</Link>,{' '}
                <Link href="/services/12-sinif" className="text-[#E35205] font-medium hover:underline">YKS hazırlık</Link>,{' '}
                <Link href="/services/mezun" className="text-[#E35205] font-medium hover:underline">mezun programı</Link>,{' '}
                <Link href="/services/ozel-ders" className="text-[#E35205] font-medium hover:underline">birebir özel ders</Link> ve{' '}
                <Link href="/services/deneme-kulubu" className="text-[#E35205] font-medium hover:underline">deneme kulübü</Link>{' '}
                programlarımızla 5. sınıftan mezuna kadar her seviyeye uygun bir planımız var.
              </p>
              <p className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-[#E35205] shrink-0" aria-hidden="true" />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E35205] transition-colors">
                  {site.address.full}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">Sıkça Sorulan Sorular</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-5 py-4 open:border-[#E35205]/30"
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white text-sm md:text-base">
                    {f.q}
                    <span className="text-[#E35205] text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 dark:text-white/60 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Blog önizleme */}
        <div className="mt-20">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Rehber Yazılar</h2>
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-[#E35205] shrink-0">
              Tüm yazılar <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="flex h-full flex-col rounded-2xl border border-black/10 dark:border-white/10 p-5 hover:border-[#E35205]/40 transition-colors"
                >
                  <span className="text-xs font-semibold text-[#E35205]">{p.category}</span>
                  <span className="mt-2 font-semibold text-slate-900 dark:text-white leading-snug">{p.title}</span>
                  <span className="mt-2 text-sm text-slate-500 dark:text-white/50 line-clamp-2">{p.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
