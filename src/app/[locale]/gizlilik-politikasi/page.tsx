import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { site, SITE_URL } from '@/config/site';
import { pageMeta } from '@/lib/seo';
import { Link } from '@/navigation';

const TITLE = 'Gizlilik Politikası';
const PATH = '/gizlilik-politikasi';

export const metadata: Metadata = pageMeta({
  title: `${TITLE} | ${site.brandName}`,
  description: `${site.legalName} gizlilik politikası: hangi bilgileri topladığımız, nasıl kullandığımız, reklam ve analiz çerezleri ile haklarınız.`,
  path: PATH,
  type: 'article',
});

export default function PrivacyPage() {
  return (
    <LegalPage title={TITLE} path={PATH} updated="5 Aralık 2026">
      <p>
        <strong>{site.legalName}</strong> (&quot;{site.brandName}&quot;) olarak, {SITE_URL} adresli internet
        sitemizi ziyaret eden öğrenci, veli ve ziyaretçilerimizin gizliliğine önem veriyoruz. Bu politika; sitemizi
        kullanırken hangi bilgilerin toplandığını, bu bilgilerin nasıl kullanıldığını ve korunduğunu açıklar.
        Kişisel verilerin işlenmesine ilişkin yasal bilgilendirme için{' '}
        <Link href="/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link>&apos;ni inceleyiniz.
      </p>

      <h2>1. Kurum Bilgileri</h2>
      <ul>
        <li><strong>Yasal Unvan:</strong> {site.legalName}</li>
        <li><strong>Marka:</strong> {site.brandName}</li>
        <li><strong>Bağlı Olduğu Kurum:</strong> {site.parentOrganization.name} — <a href={site.abdPageUrl} target="_blank" rel="noopener">{site.abdPageUrl.replace('https://', '')}</a></li>
        <li><strong>Adres:</strong> {site.address.full}</li>
        <li><strong>Telefon:</strong> <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></li>
        <li><strong>E-posta:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
      </ul>

      <h2>2. Topladığımız Bilgiler</h2>
      <h3>a) Sizin paylaştığınız bilgiler</h3>
      <p>
        Ön kayıt, randevu ve iletişim formlarımızı doldurduğunuzda; ad-soyad, telefon, e-posta, öğrencinin sınıf
        düzeyi, okulu, ilçe ve ilgilendiğiniz program gibi bilgileri gönüllü olarak paylaşırsınız. Bu bilgiler
        yalnızca talebinize yanıt vermek, sizi programlarımız hakkında bilgilendirmek ve kayıt sürecini yürütmek için
        kullanılır.
      </p>
      <h3>b) Otomatik olarak toplanan bilgiler</h3>
      <p>
        Sitemizi ziyaret ettiğinizde IP adresi, tarayıcı türü, cihaz bilgisi, ziyaret edilen sayfalar, ziyaret süresi
        ve yönlendiren site gibi teknik bilgiler sunucu kayıtları ve çerezler aracılığıyla toplanabilir.
      </p>

      <h2>3. Bilgilerin Kullanım Amaçları</h2>
      <ul>
        <li>Ön kayıt, bilgi ve randevu taleplerinize dönüş yapmak,</li>
        <li>Eğitim programlarımız hakkında bilgi vermek,</li>
        <li>Sitemizin güvenliğini sağlamak ve teknik sorunları gidermek,</li>
        <li>Site trafiğini ve reklam kampanyalarımızın performansını ölçmek,</li>
        <li>Yasal yükümlülüklerimizi yerine getirmek.</li>
      </ul>
      <p>Kişisel bilgileriniz <strong>hiçbir koşulda satılmaz veya kiralanmaz.</strong></p>

      <h2>4. Google Reklamları, Analiz ve Yeniden Pazarlama</h2>
      <p>
        Sitemizde Google LLC tarafından sunulan Google Ads (dönüşüm izleme ve yeniden pazarlama) ve Google Analytics
        hizmetleri kullanılabilir. Bu hizmetler, sitemizi ziyaret ettiğinizde tarayıcınıza çerez yerleştirerek
        reklamlarımızın etkinliğini ölçmemize ve daha önce sitemizi ziyaret etmiş kullanıcılara Google arama ağı ve
        iş ortağı sitelerde ilgili reklamlar göstermemize olanak tanır.
      </p>
      <ul>
        <li>Google&apos;ın bu verileri nasıl kullandığını <a href="https://policies.google.com/technologies/partner-sites?hl=tr" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/partner-sites</a> adresinden öğrenebilirsiniz.</li>
        <li>Kişiselleştirilmiş reklamları <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> üzerinden kapatabilirsiniz.</li>
        <li>Google Analytics&apos;i <a href="https://tools.google.com/dlpage/gaoptout?hl=tr" target="_blank" rel="noopener noreferrer">Google Analytics Devre Dışı Bırakma Eklentisi</a> ile engelleyebilirsiniz.</li>
      </ul>

      <h2>5. Çerezler</h2>
      <p>
        Sitemizde zorunlu, işlevsel, analitik ve reklam çerezleri kullanılabilir. Çerez türleri ve tercihlerinizi
        nasıl yöneteceğiniz <Link href="/cerez-politikasi">Çerez Politikası</Link> sayfamızda açıklanmıştır.
      </p>

      <h2>6. Üçüncü Taraflarla Paylaşım</h2>
      <p>
        Bilgileriniz; yalnızca hizmetin sunulması için gerekli olduğu ölçüde barındırma, e-posta ve bilişim altyapısı
        sağlayıcılarımızla, bağlı bulunduğumuz {site.parentOrganization.name} bünyesindeki yetkili birimlerle ve
        yasal zorunluluk hâlinde yetkili kamu kurumlarıyla paylaşılır. Sitemizde bulunan Instagram, WhatsApp ve Google
        Haritalar gibi üçüncü taraf bağlantı ve içeriklerinin gizlilik uygulamalarından ilgili şirketler sorumludur.
      </p>

      <h2>7. Çocukların Gizliliği</h2>
      <p>
        Hizmetlerimiz ortaokul ve lise öğrencilerine yöneliktir. 18 yaşından küçük öğrencilere ait ön kayıt
        bilgilerinin veli veya yasal temsilci tarafından ya da onların bilgisi dahilinde iletilmesini rica ederiz.
        Veli onayı olmadan iletildiğini fark ettiğimiz bilgileri talep üzerine sileriz.
      </p>

      <h2>8. Bilgi Güvenliği</h2>
      <p>
        Sitemiz SSL/TLS (HTTPS) ile şifrelenmektedir. Kişisel verilerinize yetkisiz erişimi, kaybolmasını veya
        değiştirilmesini önlemek için makul teknik ve idari tedbirleri alırız. Bununla birlikte internet üzerinden
        yapılan hiçbir veri iletiminin %100 güvenli olduğu garanti edilemez.
      </p>

      <h2>9. Haklarınız</h2>
      <p>
        KVKK&apos;nın 11. maddesi kapsamındaki haklarınızı kullanmak, bilgilerinizin güncellenmesini veya silinmesini
        talep etmek için <a href={`mailto:${site.email}`}>{site.email}</a> adresine yazabilir ya da{' '}
        <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a> numaralı telefondan bize ulaşabilirsiniz.
      </p>

      <h2>10. Politika Değişiklikleri</h2>
      <p>
        Bu Gizlilik Politikası gerektiğinde güncellenebilir. Güncel sürüm her zaman bu sayfada yayımlanır ve
        yayımlandığı tarihte yürürlüğe girer.
      </p>
    </LegalPage>
  );
}
