import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.floryasevinc.com'),
  title: {
    default: 'Florya Sevinç VIP Dershanesi',
    template: '%s | Florya Sevinç VIP Dershanesi',
  },
  description: "Florya — Sevinç VIP Dershanesi. Hedef okuluna giden yol.",
  authors: [{ name: 'Florya Sevinç VIP Dershanesi', url: 'https://www.floryasevinc.com' }],
  creator: 'Florya Sevinç VIP Dershanesi',
  publisher: 'Florya Sevinç VIP Dershanesi',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: '/logos/Sevinc-Koleji-Logo.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Florya Sevinç VIP Dershanesi',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@sevincdershanesi',
    creator: '@sevincdershanesi',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
