import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { site, SITE_URL } from '@/config/site';
import { pageMeta } from '@/lib/seo';
import { Link } from '@/navigation';

const TITLE = 'KVKK Aydınlatma Metni';
const PATH = '/kvkk-aydinlatma-metni';

export const metadata: Metadata = pageMeta({
  title: `${TITLE} | ${site.brandName}`,
  description: `${site.legalName} tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında hazırlanan aydınlatma metni.`,
  path: PATH,
  type: 'article',
});

export default function KvkkPage() {
  return (
    <LegalPage title={TITLE} path={PATH} updated="5 Aralık 2026">
      <p>
        Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) ve Aydınlatma
        Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, veri sorumlusu
        sıfatıyla <strong>{site.legalName}</strong> (&quot;{site.brandName}&quot;, &quot;Kurum&quot;) tarafından,
        internet sitemizi ({SITE_URL}) ziyaret eden, formlarımızı dolduran, bizimle telefon, WhatsApp veya e-posta
        yoluyla iletişime geçen öğrenci, veli ve ziyaretçilerimizi bilgilendirmek amacıyla hazırlanmıştır.
      </p>

      <h2>1. Veri Sorumlusu</h2>
      <ul>
        <li><strong>Unvan:</strong> {site.legalName}</li>
        <li><strong>Bağlı Olduğu Kurum:</strong> {site.parentOrganization.name} (<a href={site.abdPageUrl} target="_blank" rel="noopener">kurum sayfası</a>)</li>
        <li><strong>Adres:</strong> {site.address.full}</li>
        <li><strong>Telefon:</strong> <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></li>
        <li><strong>E-posta:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
      </ul>

      <h2>2. İşlenen Kişisel Veri Kategorileri</h2>
      <ul>
        <li><strong>Kimlik bilgileri:</strong> öğrenci ve veli adı-soyadı.</li>
        <li><strong>İletişim bilgileri:</strong> telefon numarası, e-posta adresi, ikamet edilen ilçe.</li>
        <li><strong>Eğitim bilgileri:</strong> öğrencinin sınıf düzeyi, okulu, ilgilenilen program, hedefleri ve deneme sonuçları (kayıt sonrası).</li>
        <li><strong>Talep ve şikâyet bilgileri:</strong> formlara ve mesajlara yazdığınız içerikler.</li>
        <li><strong>İşlem güvenliği bilgileri:</strong> IP adresi, tarayıcı ve cihaz bilgileri, site kullanım kayıtları.</li>
        <li><strong>Pazarlama bilgileri:</strong> çerezler aracılığıyla elde edilen ilgi alanı ve reklam etkileşim verileri (yalnızca onay verilmesi hâlinde).</li>
      </ul>

      <h2>3. Kişisel Verilerin İşlenme Amaçları</h2>
      <ul>
        <li>Ön kayıt, bilgi ve randevu taleplerinizin alınması, değerlendirilmesi ve size geri dönüş yapılması,</li>
        <li>Eğitim programlarımız, ücretler ve kayıt süreçleri hakkında bilgilendirme yapılması,</li>
        <li>Kayıt olunması hâlinde eğitim-öğretim, rehberlik, deneme sınavı ve veli bilgilendirme faaliyetlerinin yürütülmesi,</li>
        <li>5580 sayılı Özel Öğretim Kurumları Kanunu ve ilgili mevzuattan doğan yükümlülüklerin yerine getirilmesi,</li>
        <li>İnternet sitesinin güvenliğinin sağlanması, hizmet kalitesinin ölçülmesi ve geliştirilmesi,</li>
        <li>Açık rızanızın bulunması hâlinde, reklam ve tanıtım faaliyetlerinin (ör. Google Ads) ölçülmesi ve kişiselleştirilmesi.</li>
      </ul>

      <h2>4. Hukuki Sebepler ve Toplama Yöntemi</h2>
      <p>
        Kişisel verileriniz; internet sitemizdeki formlar, telefon, WhatsApp, e-posta, sosyal medya hesaplarımız ve
        kurumumuza yüz yüze başvurularınız aracılığıyla, kısmen veya tamamen otomatik yollarla toplanmaktadır.
        Bu veriler KVKK&apos;nın 5. maddesinde yer alan;
      </p>
      <ul>
        <li>bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (md. 5/2-c),</li>
        <li>veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi (md. 5/2-ç),</li>
        <li>ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati (md. 5/2-f),</li>
        <li>zorunlu olmayan çerezler ve pazarlama faaliyetleri bakımından açık rızanız (md. 5/1)</li>
      </ul>
      <p>hukuki sebeplerine dayanılarak işlenmektedir.</p>

      <h2>5. Kişisel Verilerin Aktarılması</h2>
      <p>
        Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak; bağlı bulunduğumuz {site.parentOrganization.name}
        bünyesindeki yetkili birimlere, yasal yükümlülükler kapsamında Millî Eğitim Bakanlığı ve yetkili kamu kurum
        ve kuruluşlarına, hizmet aldığımız barındırma (hosting), e-posta ve bilişim altyapısı sağlayıcılarına
        aktarılabilmektedir.
      </p>
      <p>
        İnternet sitemizin barındırma hizmeti ile analiz ve reklam hizmetleri (ör. Google LLC) sunucuları yurt
        dışında bulunabilen sağlayıcılar tarafından verilmektedir. Bu aktarımlar KVKK&apos;nın 9. maddesine uygun
        olarak, gerekli hâllerde açık rızanıza veya Kanun&apos;da öngörülen uygun güvencelere dayanılarak
        gerçekleştirilir.
      </p>

      <h2>6. Saklama Süresi</h2>
      <p>
        Ön kayıt ve bilgi talepleri kapsamında alınan veriler, talebin sonuçlanmasından itibaren en fazla 2 (iki) yıl;
        kayıtlı öğrencilere ait veriler ise ilgili mevzuatta öngörülen süreler boyunca saklanır. Sürenin dolmasıyla
        veriler silinir, yok edilir veya anonim hâle getirilir.
      </p>

      <h2>7. KVKK Madde 11 Kapsamındaki Haklarınız</h2>
      <p>Kanun&apos;un 11. maddesi uyarınca kurumumuza başvurarak;</p>
      <ul>
        <li>kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>işlenmişse buna ilişkin bilgi talep etme,</li>
        <li>işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK&apos;nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
        <li>kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
      </ul>
      <p>haklarına sahipsiniz.</p>

      <h2>8. Başvuru Yöntemi</h2>
      <p>
        Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ&apos;e uygun
        olarak kimliğinizi tevsik eden belgelerle birlikte; <strong>{site.address.full}</strong> adresine ıslak
        imzalı dilekçe ile şahsen veya noter aracılığıyla, ya da <a href={`mailto:${site.email}`}>{site.email}</a>{' '}
        adresine kayıtlı elektronik posta (KEP), güvenli elektronik imza veya sistemimizde kayıtlı e-posta adresiniz
        üzerinden iletebilirsiniz. Başvurular en geç 30 (otuz) gün içinde ücretsiz olarak sonuçlandırılır.
      </p>
      <p>
        Çerezlere ilişkin ayrıntılı bilgi için <Link href="/cerez-politikasi">Çerez Politikası</Link>, genel
        uygulamalarımız için <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link> sayfalarımızı
        inceleyebilirsiniz.
      </p>
    </LegalPage>
  );
}
