import type { Metadata, Viewport } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import '../globals.css';
import JsonLd from '@/components/shared/JsonLd';
import { site, SITE_URL } from '@/config/site';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  fallback: ['system-ui', 'arial'],
});

const GTM_ID = 'GTM-KSCWDFL3';
const gtmInit = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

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

  const origin = SITE_URL;

  return {
    title: { absolute: t('title') },
    description: t('description'),
    keywords: [
      'Florya dershane',
      'Florya Sevinç VİP',
      'Bakırköy dershane',
      'Yeşilköy dershane',
      'Florya özel öğretim kursu',
      'Florya LGS kursu',
      'Florya YKS kursu',
      'Bakırköy LGS dershanesi',
      'Bakırköy mezun kursu',
      'Florya özel ders',
      'TYT AYT hazırlık Bakırköy',
      'deneme kulübü Florya',
    ],
    category: 'education',
    applicationName: site.brandName,
    authors: [{ name: site.legalName, url: origin }],
    creator: site.legalName,
    publisher: site.legalName,
    formatDetection: { telephone: true, email: true, address: true },
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      siteName: site.brandName,
      title: t('title'),
      description: t('description'),
      images: [
        {
          url: `${origin}/okul/okul.jpeg`,
          width: 1360,
          height: 1020,
          alt: 'Florya Sevinç VİP Dershanesi',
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

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#E35205',
};

const organizationLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      '@id': `${SITE_URL}/#organization`,
      name: site.brandName,
      alternateName: ['Florya Sevinç VIP', 'Sevinç VİP Florya', 'Florya Sevinç Dershanesi'],
      legalName: site.legalName,
      url: SITE_URL,
      logo: `${SITE_URL}/logos/Sevinc-Koleji-Logo.png`,
      image: `${SITE_URL}/okul/okul.jpeg`,
      description:
        "Florya Sevinç VİP Özel Öğretim Kursu; Florya, Yeşilköy ve Bakırköy'de 5. sınıftan mezuna LGS ve YKS hazırlık, birebir özel ders, deneme kulübü ve rehberlik hizmeti sunar.",
      email: site.email,
      telephone: site.phoneIntl,
      priceRange: '₺₺',
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.district,
        addressRegion: site.address.city,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: site.mapsUrl,
      areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
      parentOrganization: {
        '@type': 'EducationalOrganization',
        name: site.parentOrganization.name,
        url: site.parentOrganization.url,
      },
      sameAs: [site.instagram, site.abdPageUrl],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: site.phoneIntl,
        email: site.email,
        contactType: 'customer service',
        areaServed: 'TR',
        availableLanguage: 'Turkish',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Eğitim Programları',
        itemListElement: [
          ['LGS Hazırlık (8. Sınıf)', '/services/8-sinif'],
          ['YKS Hazırlık (12. Sınıf)', '/services/12-sinif'],
          ['Mezun YKS Programı', '/services/mezun'],
          ['Ortaokul Destek (5-7. Sınıf)', '/services/5-sinif'],
          ['Lise Destek (9-11. Sınıf)', '/services/9-sinif'],
          ['Birebir Özel Ders', '/services/ozel-ders'],
          ['Deneme Kulübü', '/services/deneme-kulubu'],
        ].map(([name, path]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Course', name, url: `${SITE_URL}/tr${path}`, provider: { '@id': `${SITE_URL}/#organization` } },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.brandName,
      inLanguage: 'tr-TR',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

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
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: gtmInit }} />
        <JsonLd data={organizationLd} />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
        <Providers locale={locale} messages={messages ?? {}}>
            <Navbar />
            <main className="relative z-10 pb-20 xl:pb-0">
              {children}
            </main>
            <Footer />
            <MobileStickyButton />
        </Providers>
      </body>
    </html>
  );
}
