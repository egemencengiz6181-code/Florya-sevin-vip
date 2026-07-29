import type { Metadata } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  fallback: ['system-ui', 'arial'],
});

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });

  const origin = 'https://www.floryasevinc.com';

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'Florya dershane',
      'Florya özel ders',
      'LGS hazırlık Florya',
      'YKS hazırlık İstanbul',
      'ortaokul hazırlık',
      'lise hazırlık',
      'Sevinç VIP',
      'özel eğitim Florya',
      'TYT AYT hazırlık',
      'deneme sınavı',
      'bireysel rehberlik',
    ],
    category: 'education',
    alternates: {
      canonical: `${origin}/${locale}`,
    },
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      siteName: 'Florya Sevinç VIP Dershanesi',
      title: t('title'),
      description: t('description'),
      url: `${origin}/${locale}`,
      images: [
        {
          url: `${origin}/logos/Sevinc-Koleji-Logo.png`,
          width: 1200,
          height: 630,
          alt: 'Florya Sevinç VIP Dershanesi',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: '/logos/Sevinc-Koleji-Logo.png',
      apple: '/logos/Sevinc-Koleji-Logo.png',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Florya Sevinç VIP Dershanesi",
              "url": "https://www.floryasevinc.com",
              "description": "Florya'da ortaokul, lise ve YKS hazırlık ders programları. Deneyimli öğretmenler, bireysel takip ve kanıtlanmış ders programları.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Florya",
                "addressRegion": "İstanbul",
                "addressCountry": "TR"
              },
              "telephone": "+90 212 598 4550",
              "sameAs": [
                "https://www.instagram.com/florya.sevinc.vip/"
              ]
            })
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
        <Providers locale={locale} messages={messages ?? {}}>
            <Navbar />
            <main className="relative z-10 pb-20 md:pb-0">
              {children}
            </main>
            <Footer />
            <MobileStickyButton />
        </Providers>
      </body>
    </html>
  );
}
