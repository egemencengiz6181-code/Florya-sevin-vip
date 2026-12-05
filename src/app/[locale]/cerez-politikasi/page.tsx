import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { site, SITE_URL } from '@/config/site';
import { pageMeta } from '@/lib/seo';
import { Link } from '@/navigation';

const TITLE = 'Çerez Politikası';
const PATH = '/cerez-politikasi';

export const metadata: Metadata = pageMeta({
  title: `${TITLE} | ${site.brandName}`,
  description: `${site.brandName} internet sitesinde kullanılan çerezler, kullanım amaçları ve çerez tercihlerinizi nasıl yönetebileceğiniz.`,
  path: PATH,
  type: 'article',
});

export default function CookiePage() {
  return (
    <LegalPage title={TITLE} path={PATH} updated="5 Aralık 2026">
      <p>
        <strong>{site.legalName}</strong> olarak {SITE_URL} adresli internet sitemizde çerezler (cookies) ve benzeri
        teknolojiler kullanmaktayız. Bu politika, hangi çerezleri neden kullandığımızı ve tercihlerinizi nasıl
        yönetebileceğinizi açıklar.
      </p>

      <h2>Çerez Nedir?</h2>
      <p>
        Çerezler, bir internet sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin
        dosyalarıdır. Siteyi tekrar ziyaret ettiğinizde tercihlerinizi hatırlamaya ve sitenin nasıl kullanıldığını
        anlamamıza yardımcı olurlar.
      </p>

      <h2>Kullandığımız Çerez Türleri</h2>
      <ul>
        <li>
          <strong>Zorunlu çerezler:</strong> Sitenin temel işlevleri (sayfa gezintisi, güvenlik, dil ve tema tercihi)
          için gereklidir; devre dışı bırakılamaz. Hukuki sebep: meşru menfaat ve sözleşmenin ifası.
        </li>
        <li>
          <strong>Analitik çerezler:</strong> Ziyaretçi sayısı, en çok ziyaret edilen sayfalar ve trafik kaynakları
          gibi bilgileri anonim/istatistiksel olarak ölçer (ör. Google Analytics). Açık rızanıza dayanır.
        </li>
        <li>
          <strong>Reklam ve yeniden pazarlama çerezleri:</strong> Google Ads dönüşüm izleme ve yeniden pazarlama
          çerezleri, reklamlarımızın performansını ölçmek ve sitemizi ziyaret etmiş kişilere ilgili reklamlar
          göstermek için kullanılır. Açık rızanıza dayanır.
        </li>
        <li>
          <strong>Üçüncü taraf içerik çerezleri:</strong> Sayfalarımızdaki Google Haritalar gibi gömülü içerikler,
          ilgili sağlayıcının kendi çerezlerini yerleştirebilir.
        </li>
      </ul>

      <h2>Çerezleri Nasıl Yönetebilirsiniz?</h2>
      <p>
        Tarayıcınızın ayarlarından çerezleri silebilir, engelleyebilir veya her çerez yerleştirildiğinde uyarı
        almayı seçebilirsiniz. Zorunlu çerezlerin engellenmesi sitenin bazı bölümlerinin düzgün çalışmamasına yol
        açabilir.
      </p>
      <ul>
        <li><a href="https://support.google.com/chrome/answer/95647?hl=tr" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
        <li><a href="https://support.apple.com/tr-tr/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
        <li><a href="https://support.mozilla.org/tr/kb/cerezleri-silme-web-sitelerinin-bilgilerini-kaldirma" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
        <li><a href="https://support.microsoft.com/tr-tr/microsoft-edge" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
      </ul>
      <p>
        Kişiselleştirilmiş Google reklamlarını <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a>{' '}
        üzerinden kapatabilirsiniz.
      </p>

      <h2>İletişim</h2>
      <p>
        Çerezler ve kişisel verileriniz hakkındaki sorularınız için <a href={`mailto:${site.email}`}>{site.email}</a>{' '}
        adresinden bize ulaşabilirsiniz. Ayrıntılı bilgi: <Link href="/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link>{' '}
        ve <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link>.
      </p>
    </LegalPage>
  );
}
