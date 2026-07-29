import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ön Kayıt Formu | Florya Sevinç VIP Dershanesi',
  description: 'Florya Sevinç VIP Dershanesi ön kayıt formu - Hemen başvurun, sizinle iletişime geçelim.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function FormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
