// Tek kaynak: kurum bilgileri, yasal unvan ve iletişim.
// Bilgiler ABD Eğitim Kurumları kurum sayfasıyla uyumludur:
// https://www.abdegitimkurumlari.com/kurumlarimiz/florya-sevinc-vip

export const SITE_URL = 'https://www.floryasevinc.com';

export const site = {
  url: SITE_URL,
  brandName: 'Florya Sevinç VİP Dershanesi',
  shortName: 'Florya Sevinç VİP',
  /** Yasal unvan (MEB kayıtlı özel öğretim kursu) */
  legalName: 'Florya Sevinç VİP Özel Öğretim Kursu',
  institutionType: 'Özel Öğretim Kursu',
  parentOrganization: {
    name: 'ABD Eğitim Kurumları',
    url: 'https://www.abdegitimkurumlari.com',
  },
  /** Kurumun ABD Eğitim Kurumları'ndaki resmi sayfası */
  abdPageUrl: 'https://www.abdegitimkurumlari.com/kurumlarimiz/florya-sevinc-vip',
  email: 'floryasevincvip@abdegitimkurumlari.com',
  phoneDisplay: '0 (212) 598 45 50',
  phoneE164: '+902125984550',
  phoneIntl: '+90 212 598 45 50',
  whatsapp: 'https://wa.me/902125984550',
  instagram: 'https://www.instagram.com/floryasevincvip',
  address: {
    full: 'Şenlikköy Mah., Florya Cad., Özgen Sok., No: 3A/1, 34153 Bakırköy/İstanbul',
    street: 'Şenlikköy Mah., Florya Cad., Özgen Sok., No: 3A/1',
    neighborhood: 'Şenlikköy',
    district: 'Bakırköy',
    city: 'İstanbul',
    postalCode: '34153',
    country: 'TR',
  },
  geo: { lat: 40.9817235, lng: 28.7935916 },
  mapsUrl:
    'https://www.google.com/maps/place/FLORYA+SEV%C4%B0N%C3%87+V%C4%B0P/@40.9817235,28.7935916,15z/data=!4m6!3m5!1s0x14caa3eb7df5cb51:0xb9e7277a50230ec4!8m2!3d40.9817235!4d28.7935916!16s%2Fg%2F11t27mkl7c',
  /** Hizmet verilen bölgeler (yerel SEO) */
  areaServed: [
    'Florya',
    'Şenlikköy',
    'Yeşilköy',
    'Yeşilyurt',
    'Basınköy',
    'Ataköy',
    'Bakırköy',
    'Kartaltepe',
    'Zuhuratbaba',
    'Sefaköy',
    'Küçükçekmece',
  ],
} as const;

export type Site = typeof site;
