import type { Metadata } from 'next';
import { site, SITE_URL } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: site.brandName,
  description:
    "Florya Sevinç VİP Özel Öğretim Kursu — Florya, Yeşilköy ve Bakırköy'de LGS ve YKS hazırlık dershanesi.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: '/logos/Sevinc-Koleji-Logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
