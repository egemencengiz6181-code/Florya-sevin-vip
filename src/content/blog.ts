// Blog içerikleri — anahtar kelime ve bölge odaklı SEO yazıları.
// Her yazı statik olarak üretilir (SSG) ve sitemap'e otomatik eklenir.

export type Block =
  | { type: 'p'; html: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'cta'; title: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  /** <title> etiketi (≤ 60 karakter hedeflenir) */
  metaTitle: string;
  /** meta description (≤ 160 karakter) */
  description: string;
  excerpt: string;
  category: 'LGS' | 'YKS' | 'Dershane Rehberi';
  keywords: string[];
  datePublished: string; // ISO
  dateModified: string; // ISO
  readingMinutes: number;
  image: { src: string; alt: string; width: number; height: number };
  content: Block[];
  faq: { q: string; a: string }[];
}

export const posts: BlogPost[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'florya-dershane-secimi-rehberi',
    title: "Florya'da Dershane Seçerken Dikkat Edilmesi Gereken 10 Kriter",
    metaTitle: 'Florya Dershane Seçimi: 10 Kritik Kriter (2027 Rehberi)',
    description:
      "Florya, Yeşilköy ve Bakırköy'de dershane arayan veliler için 10 maddelik seçim rehberi: sınıf mevcudu, deneme sistemi, rehberlik, ulaşım ve fiyat.",
    excerpt:
      "Florya ve Bakırköy çevresinde doğru dershaneyi seçmek, LGS ve YKS başarısını doğrudan etkiler. Velilerin karar verirken bakması gereken 10 kriteri derledik.",
    category: 'Dershane Rehberi',
    keywords: [
      'Florya dershane',
      'Bakırköy dershane',
      'Yeşilköy dershane',
      'Florya özel öğretim kursu',
      'en iyi dershane Florya',
      'dershane seçimi',
    ],
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    readingMinutes: 7,
    image: { src: '/okul2/unnamed-6.jpg', alt: 'Florya Sevinç VİP Dershanesi derslik', width: 840, height: 1020 },
    content: [
      {
        type: 'p',
        html:
          "Florya, Yeşilköy, Şenlikköy ve Bakırköy'de yaşayan pek çok aile her yıl aynı soruyu soruyor: <strong>“Çocuğum için en doğru dershane hangisi?”</strong> 2016'dan sonra dershaneler <strong>özel öğretim kursu</strong> statüsüne geçti; bu da kurumların hem MEB denetiminde olduğu hem de birbirinden çok farklı eğitim modelleri sunduğu anlamına geliyor. Bu rehberde, Florya'da dershane seçerken bakmanız gereken 10 kriteri ve sormanız gereken soruları bulacaksınız.",
      },
      { type: 'h2', text: '1. Kurumun yasal statüsü ve MEB kaydı' },
      {
        type: 'p',
        html:
          "Bir dershanenin resmi olarak <strong>“Özel Öğretim Kursu”</strong> unvanıyla faaliyet gösterip göstermediğini mutlaka kontrol edin. Yasal unvan, açık adres ve iletişim bilgileri internet sitesinde ve kurum girişinde açıkça yer almalıdır. Florya Sevinç VİP Dershanesi, <strong>Florya Sevinç VİP Özel Öğretim Kursu</strong> unvanıyla ve ABD Eğitim Kurumları çatısı altında hizmet verir.",
      },
      { type: 'h2', text: '2. Sınıf mevcudu: kalabalık sınıf mı, butik sınıf mı?' },
      {
        type: 'p',
        html:
          "LGS ve YKS hazırlığında öğretmenin her öğrenciye zaman ayırabilmesi kritik önemdedir. 30–40 kişilik sınıflarda soru sorma fırsatı azalır. <strong>VIP / butik sınıf modeli</strong> uygulayan kurumlarda öğretmen, öğrencinin eksiklerini çok daha hızlı fark eder. Görüşmede “Bir sınıfta en fazla kaç öğrenci var?” sorusunu mutlaka sorun.",
      },
      { type: 'h2', text: '3. Deneme sınavı sıklığı ve analiz sistemi' },
      {
        type: 'p',
        html:
          "Deneme sınavı yapmak tek başına yeterli değildir; asıl fark <strong>denemeden sonra ne yapıldığında</strong> ortaya çıkar. İyi bir dershane her denemenin ardından konu bazlı net analizi çıkarır, öğrencinin hatalı sorularından <strong>kişiye özel soru bankası</strong> hazırlar ve bir sonraki haftanın çalışma programını buna göre günceller.",
      },
      {
        type: 'ul',
        items: [
          '8. sınıf (LGS) için haftalık deneme ideal kabul edilir.',
          '12. sınıf ve mezunlar için haftalık TYT-AYT denemesi ve ayrıntılı analiz beklenmelidir.',
          'Ara sınıflarda (5, 6, 7, 9, 10, 11) 15 günde bir deneme, sınav kaygısını azaltmak için yeterlidir.',
        ],
      },
      { type: 'h2', text: '4. Birebir ders ve etüt imkânı' },
      {
        type: 'p',
        html:
          "Grup derslerinde anlaşılmayan konular, birebir derslerle kapatılmazsa birikir. Haftalık <strong>birebir özel ders</strong>, öğretmenle <strong>soru çözüm saatleri</strong> ve hafta içi <strong>etüt</strong> programı sunulup sunulmadığını öğrenin. Florya Sevinç VİP'te her öğrenci rehberlik görüşmesi sonucunda belirlenen eksik konularda haftalık birebir ders alır.",
      },
      { type: 'h2', text: '5. Rehberlik ve psikolojik danışmanlık desteği' },
      {
        type: 'p',
        html:
          "Sınav süreci sadece akademik değil, duygusal bir maratondur. Bireysel rehberlik görüşmeleri, haftalık ders çalışma programı takibi, dikkat ve tanıma testleri, motivasyon seminerleri ve <strong>veli bilgilendirme</strong> toplantıları olan bir kurum seçin. Ayrıntılar için <a href=\"/tr/rehberlik\">rehberlik hizmetimizi</a> inceleyebilirsiniz.",
      },
      { type: 'h2', text: '6. Öğretmen kadrosunun deneyimi' },
      {
        type: 'p',
        html:
          'Öğretmenlerin LGS ve YKS müfredatına, yeni nesil soru tiplerine ve sınav stratejilerine ne kadar hâkim olduğunu sorun. Kadronun her yıl değişmemesi, öğrencinin öğretmeniyle güven ilişkisi kurabilmesi açısından da önemlidir.',
      },
      { type: 'h2', text: '7. Ulaşım ve konum: Florya, Yeşilköy, Bakırköy' },
      {
        type: 'p',
        html:
          "Öğrencinin dershaneye ulaşırken harcadığı her dakika, çalışma süresinden eksilir. Florya Caddesi üzerinde bulunan kurumumuz; <strong>Florya, Şenlikköy, Yeşilköy, Yeşilyurt, Basınköy ve Ataköy</strong>'den kısa sürede ulaşılabilir konumdadır. Marmaray Florya ve Yeşilköy istasyonları ile Florya Caddesi'ndeki toplu taşıma hatları ulaşımı kolaylaştırır.",
      },
      { type: 'h2', text: '8. Program içeriği ve haftalık ders saati' },
      {
        type: 'p',
        html:
          'Sınıf düzeyine göre haftalık ders saati, hafta sonu ve hafta içi programın dağılımı, kamp ve tatil dönemi çalışmalarını karşılaştırın. Örneğin kurumumuzda 8. sınıf için haftada 16 saat, mezun grubu için haftada 20 saat ders uygulanır. Tüm programları <a href="/tr/services">programlarımız sayfasında</a> görebilirsiniz.',
      },
      { type: 'h2', text: '9. Dijital takip ve veliyle iletişim' },
      {
        type: 'p',
        html:
          'Deneme sonuçlarının, devamsızlığın ve başarı grafiğinin dijital ortamda veliyle paylaşılması, süreci şeffaf hâle getirir. Kurumun veliye ne sıklıkla geri bildirim verdiğini mutlaka sorun.',
      },
      { type: 'h2', text: '10. Dershane fiyatları ve sunulan hizmet' },
      {
        type: 'p',
        html:
          "Florya dershane fiyatlarını karşılaştırırken yalnızca toplam ücrete değil, <strong>ücrete neyin dahil olduğuna</strong> bakın: yayın seti, deneme sınavları, birebir ders, etüt, rehberlik ve kamp programları dahil mi? Ders saati başına düşen maliyet çoğu zaman daha doğru bir karşılaştırma sağlar. Güncel ücret bilgisi için kurumumuzu <a href=\"tel:+902125984550\">0 (212) 598 45 50</a> numarasından arayabilirsiniz.",
      },
      {
        type: 'quote',
        text: 'Doğru dershane, en kalabalık ya da en reklamı yapılan kurum değil; çocuğunuzun eksiklerini en hızlı fark eden ve bunları sistemli biçimde kapatan kurumdur.',
      },
      {
        type: 'cta',
        title: 'Florya Sevinç VİP’i yerinde görün',
        text: 'Ücretsiz ön görüşme ve seviye belirleme için randevu alın; sınıflarımızı, öğretmenlerimizi ve deneme analiz sistemimizi yerinde inceleyin.',
      },
    ],
    faq: [
      {
        q: "Florya'da dershane fiyatları ne kadar?",
        a: 'Ücretler sınıf düzeyine, haftalık ders saatine ve programa dahil hizmetlere (birebir ders, deneme, yayın, etüt) göre değişir. Güncel fiyat bilgisi için 0 (212) 598 45 50 numaralı telefondan bize ulaşabilirsiniz.',
      },
      {
        q: 'Dershane ile özel öğretim kursu arasında fark var mı?',
        a: '2016 yılında yapılan düzenlemeyle dershaneler “özel öğretim kursu” statüsüne geçmiştir. Günlük dilde hâlâ “dershane” denmektedir; yasal unvan ise özel öğretim kursudur.',
      },
      {
        q: "Yeşilköy ve Bakırköy'den Florya Sevinç VİP'e ulaşım kolay mı?",
        a: 'Evet. Kurumumuz Şenlikköy, Florya Caddesi üzerindedir; Yeşilköy, Yeşilyurt, Basınköy ve Ataköy’den Marmaray ve Florya Caddesi’ndeki toplu taşıma hatlarıyla kısa sürede ulaşılabilir.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'lgs-hazirlik-rehberi-florya',
    title: 'LGS Hazırlık Rehberi: 8. Sınıfta Ay Ay Çalışma Planı ve Florya’da LGS Kursu',
    metaTitle: 'LGS Hazırlık Rehberi: Ay Ay Çalışma Planı | Florya LGS Kursu',
    description:
      "8. sınıf öğrencileri için ay ay LGS çalışma planı, deneme stratejisi ve net artırma taktikleri. Florya ve Bakırköy'de LGS kursu arayan veliler için rehber.",
    excerpt:
      'LGS’de başarı, eylülden haziran’a kadar planlı ilerleyen bir maratondur. 8. sınıf öğrencileri için ay ay çalışma planını ve net artırma stratejilerini hazırladık.',
    category: 'LGS',
    keywords: [
      'LGS hazırlık',
      'Florya LGS kursu',
      'Bakırköy LGS dershanesi',
      '8. sınıf dershane Florya',
      'LGS çalışma programı',
      'LGS deneme',
    ],
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    readingMinutes: 8,
    image: { src: '/okul2/unnamed-7.jpg', alt: 'LGS hazırlık dersi - Florya Sevinç VİP', width: 765, height: 1020 },
    content: [
      {
        type: 'p',
        html:
          "Liselere Geçiş Sistemi (LGS), 8. sınıf öğrencilerinin nitelikli liselere yerleşmesini belirleyen merkezi sınavdır. Sınav; Türkçe, Matematik, Fen Bilimleri, T.C. İnkılap Tarihi ve Atatürkçülük, Din Kültürü ve Ahlak Bilgisi ile Yabancı Dil testlerinden oluşur ve <strong>yeni nesil, okuduğunu anlama ve yorumlama</strong> odaklı sorular içerir. Bu yazıda Florya ve Bakırköy'deki 8. sınıf öğrencileri için ay ay uygulanabilir bir <strong>LGS hazırlık planı</strong> paylaşıyoruz.",
      },
      { type: 'h2', text: 'LGS’ye hazırlık ne zaman başlamalı?' },
      {
        type: 'p',
        html:
          "LGS 8. sınıf müfredatını kapsasa da başarının temeli <strong>5, 6 ve 7. sınıfta</strong> atılır. Okuma alışkanlığı, temel matematik becerileri ve düzenli soru çözme rutini erken kazanılırsa 8. sınıf çok daha verimli geçer. Kurumumuzda 5. sınıftan itibaren <a href=\"/tr/services/5-sinif\">ortaokul programları</a> bu temeli hedefler; <a href=\"/tr/services/7-sinif\">7. sınıf programımız</a> ise LGS'ye geçişin hazırlık yılıdır.",
      },
      { type: 'h2', text: 'Ay ay LGS çalışma planı' },
      { type: 'h3', text: 'Eylül – Ekim: Seviye tespiti ve rutin oluşturma' },
      {
        type: 'ul',
        items: [
          'İlk denemeyle her dersten başlangıç netini belirleyin.',
          'Haftalık ders çalışma programı oluşturun; okul + dershane + bireysel çalışma saatlerini netleştirin.',
          'Her gün en az 20–30 dakika paragraf ve yeni nesil soru çözümü yapın.',
        ],
      },
      { type: 'h3', text: 'Kasım – Ocak: Konu tamamlama ve eksik kapatma' },
      {
        type: 'ul',
        items: [
          'Okulda işlenen konuları aynı hafta içinde dershanede pekiştirin.',
          'Deneme analizinde en çok hata yapılan 3 konuyu her hafta birebir derste çalışın.',
          'Yarıyıl tatilini kamp programıyla değerlendirerek ilk dönem konularını tekrar edin.',
        ],
      },
      { type: 'h3', text: 'Şubat – Nisan: Deneme yoğunluğu ve hız' },
      {
        type: 'ul',
        items: [
          'Haftalık LGS denemesine girin; süre yönetimini gerçek sınav koşullarında çalışın.',
          'Yanlış ve boş soruları “sıfır hata defteri”ne aktarın ve haftalık tekrar edin.',
          'İkinci dönem konularını eş zamanlı tamamlayın.',
        ],
      },
      { type: 'h3', text: 'Mayıs – Haziran: Genel tekrar ve sınav provası' },
      {
        type: 'ul',
        items: [
          'Yeni konu öğrenmek yerine tekrar ve deneme ağırlıklı çalışın.',
          'Sınav saatinde deneme çözerek biyolojik ritmi sınav gününe ayarlayın.',
          'Uyku düzenine ve beslenmeye dikkat edin; son hafta yoğunluğu azaltın.',
        ],
      },
      { type: 'h2', text: 'LGS’de net artırmanın 6 etkili yolu' },
      {
        type: 'ol',
        items: [
          '<strong>Deneme analizini atlamayın:</strong> Netten çok, yanlışın nedeni önemlidir (bilgi eksiği mi, dikkat hatası mı, süre mi?).',
          '<strong>Paragraf her gün:</strong> Türkçe dışındaki derslerde de soru kökünü doğru okumak net kazandırır.',
          '<strong>Matematikte konu sırasına uyun:</strong> Çarpanlar-katlar ve üslü ifadeler gibi temel konular sonraki konuların altyapısıdır.',
          '<strong>Fen’de deney ve grafik soruları:</strong> Yeni nesil fen sorularının önemli kısmı tablo-grafik yorumlamaya dayanır.',
          '<strong>Sözel derslerde kısa tekrar:</strong> İnkılap Tarihi ve Din Kültürü’nde haftalık kısa tekrarlar yüksek verim sağlar.',
          '<strong>Kişiye özel soru bankası:</strong> Denemelerde yapılan hatalara benzer sorularla çalışmak aynı hatanın tekrarını önler.',
        ],
      },
      { type: 'h2', text: 'Florya’da LGS kursu seçerken nelere bakmalı?' },
      {
        type: 'p',
        html:
          "LGS kursu seçerken haftalık deneme ve analiz sistemi, birebir ders, rehberlik ve veli bilgilendirmesi öne çıkan kriterlerdir. <a href=\"/tr/services/8-sinif\">8. sınıf LGS programımızda</a> öğrencilerimiz haftada 16 saat ders, haftalık LGS denemesi, birebir ders ve <strong>Baykuş Kütüphane</strong> etüt programıyla hazırlanır. Ayrıntılı bir karşılaştırma için <a href=\"/tr/blog/florya-dershane-secimi-rehberi\">Florya'da dershane seçim rehberimize</a> göz atabilirsiniz.",
      },
      {
        type: 'quote',
        text: 'LGS’de fark yaratan, son üç ayda çok çalışmak değil; eylülden itibaren her hafta küçük ama düzenli adımlar atmaktır.',
      },
      {
        type: 'cta',
        title: 'Ücretsiz LGS seviye belirleme',
        text: 'Çocuğunuzun mevcut seviyesini ve hedef lise için gereken neti birlikte belirleyelim. Ön görüşme için hemen randevu alın.',
      },
    ],
    faq: [
      {
        q: 'LGS için dershaneye kaçıncı sınıfta başlanmalı?',
        a: 'Temel beceriler için 5–7. sınıfta düzenli destek idealdir. Yoğun LGS hazırlığı ise 8. sınıfın başında, eylül ayında başlamalıdır.',
      },
      {
        q: 'LGS’ye hazırlanırken haftada kaç deneme çözülmeli?',
        a: '8. sınıfta haftada bir kapsamlı LGS denemesi ve ardından ayrıntılı analiz yeterli ve etkilidir. Deneme sayısından çok analiz kalitesi önemlidir.',
      },
      {
        q: 'Florya Sevinç VİP’te 8. sınıf programı neleri kapsıyor?',
        a: 'Haftalık 16 saat ders, haftalık LGS denemesi, birebir ders, Baykuş Kütüphane etüt programı, bireysel rehberlik ve veli bilgilendirmesi programa dahildir.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'yks-hazirlik-mezun-12-sinif-florya',
    title: 'YKS Hazırlık: 12. Sınıf ve Mezunlar İçin TYT-AYT Çalışma Programı',
    metaTitle: 'YKS Hazırlık: TYT-AYT Çalışma Programı | Florya YKS Kursu',
    description:
      "12. sınıf ve mezun öğrenciler için TYT-AYT çalışma programı, deneme analizi ve motivasyon taktikleri. Florya ve Bakırköy'de YKS kursu arayanlar için rehber.",
    excerpt:
      'TYT ve AYT’ye hazırlanan 12. sınıf ve mezun öğrenciler için haftalık çalışma şablonu, deneme stratejisi ve mezun yılı için motivasyon önerileri.',
    category: 'YKS',
    keywords: [
      'YKS hazırlık',
      'Florya YKS kursu',
      'Bakırköy mezun dershanesi',
      'TYT AYT çalışma programı',
      '12. sınıf dershane Florya',
      'mezun kursu Florya',
    ],
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    readingMinutes: 8,
    image: { src: '/okul/okul.jpeg', alt: 'YKS hazırlık sınıfı - Florya Sevinç VİP Dershanesi', width: 1360, height: 1020 },
    content: [
      {
        type: 'p',
        html:
          "Yükseköğretim Kurumları Sınavı (YKS); <strong>TYT</strong> (Temel Yeterlilik Testi), <strong>AYT</strong> (Alan Yeterlilik Testi) ve <strong>YDT</strong> (Yabancı Dil Testi) oturumlarından oluşur. 12. sınıf öğrencileri okulla sınav hazırlığını dengelemeye çalışırken, mezun öğrenciler tüm zamanını sınava ayırmanın avantajını doğru planlamayla değerlendirmelidir. Bu rehberde Florya ve Bakırköy'deki YKS adayları için uygulanabilir bir <strong>TYT-AYT çalışma programı</strong> sunuyoruz.",
      },
      { type: 'h2', text: 'TYT mi, AYT mi? Öncelik nasıl belirlenir?' },
      {
        type: 'p',
        html:
          "TYT, tüm adaylar için ortak ve baraj niteliğindedir; Türkçe ve temel matematik netleri sıralamayı doğrudan etkiler. Bu nedenle <strong>eylül–ocak döneminde TYT ağırlıklı</strong>, <strong>şubattan sonra AYT ağırlıklı</strong> bir plan çoğu öğrenci için en verimli yaklaşımdır. Sayısal, eşit ağırlık ve sözel alanlarda AYT konu dağılımı farklı olduğundan program alana göre kişiselleştirilmelidir.",
      },
      { type: 'h2', text: 'Haftalık YKS çalışma şablonu' },
      {
        type: 'ul',
        items: [
          '<strong>Her gün:</strong> 40 paragraf/problem rutini (TYT Türkçe + temel matematik).',
          '<strong>Hafta içi:</strong> Günde 2 ana ders bloğu (konu + soru), 1 tekrar bloğu.',
          '<strong>Hafta sonu:</strong> 1 TYT veya AYT denemesi + aynı gün ayrıntılı analiz.',
          '<strong>Haftalık:</strong> Denemede en çok hata yapılan 3 konu için birebir ders veya etüt.',
          '<strong>Aylık:</strong> Hedef net ve sıralama kontrolü; programın yeniden düzenlenmesi.',
        ],
      },
      { type: 'h2', text: '12. sınıf öğrencileri için öneriler' },
      {
        type: 'p',
        html:
          "12. sınıfta okul sınavları, devamsızlık ve YKS hazırlığı aynı anda yürür. Okul derslerinin YKS müfredatıyla örtüşen kısımlarını fırsata çevirin; okulda işlenen konuyu aynı hafta dershanede soru çözümüyle pekiştirin. <a href=\"/tr/services/12-sinif\">12. sınıf programımızda</a> haftalık 12 saat ders, haftalık TYT-AYT denemesi ve birebir ders ile bu denge kurulur.",
      },
      { type: 'h2', text: 'Mezun öğrenciler için öneriler' },
      {
        type: 'p',
        html:
          "Mezun yılı, doğru yönetildiğinde en büyük sıçramanın yaşandığı yıldır. Ancak serbest zamanın fazlalığı disiplin gerektirir. Sabit bir günlük program, düzenli deneme takvimi ve <strong>dershane/kütüphane ortamında çalışma</strong> mezun öğrencilerin en önemli başarı faktörleridir. <a href=\"/tr/services/mezun\">Mezun programımızda</a> haftalık 20 saat ders, haftalık deneme ve Baykuş Kütüphane ile gün boyu yapılandırılmış çalışma imkânı sunulur.",
      },
      { type: 'h2', text: 'Deneme analizi: netleri yükselten asıl adım' },
      {
        type: 'ol',
        items: [
          'Her yanlışı “bilgi eksiği”, “işlem/dikkat hatası” ve “süre yetersizliği” olarak sınıflandırın.',
          'Bilgi eksiği olan konuları haftalık programa ekleyin.',
          'Dikkat hatalarını azaltmak için soru kökünü işaretleme alışkanlığı kazanın.',
          'Süre sorununu turlama tekniğiyle (önce kolay sorular) çözün.',
          'Hatalı sorulara benzer sorularla oluşturulan <strong>kişiye özel soru bankasıyla</strong> tekrar yapın.',
        ],
      },
      { type: 'h2', text: 'Motivasyon ve sınav kaygısı' },
      {
        type: 'p',
        html:
          "Uzun bir hazırlık sürecinde motivasyon dalgalanması doğaldır. Küçük haftalık hedefler koymak, ilerlemeyi grafikle takip etmek ve düzenli <a href=\"/tr/rehberlik\">rehberlik görüşmeleri</a> yapmak bu dalgalanmayı yönetmeyi kolaylaştırır. Uyku, beslenme ve kısa egzersiz molaları da en az ders çalışmak kadar önemlidir.",
      },
      {
        type: 'quote',
        text: 'YKS’de kazanan, en çok soru çözen değil; çözdüğü her denemeden ders çıkarıp programını haftalık olarak güncelleyen öğrencidir.',
      },
      {
        type: 'cta',
        title: 'Florya’da YKS’ye birlikte hazırlanalım',
        text: '12. sınıf ve mezun programlarımız için ücretsiz ön görüşme ve deneme analizi randevusu alın.',
      },
    ],
    faq: [
      {
        q: 'Mezun öğrenciler için dershane gerekli mi?',
        a: 'Zorunlu değildir ancak yapılandırılmış program, düzenli deneme, birebir ders ve çalışma ortamı mezun öğrencilerin disiplinini ve verimini belirgin şekilde artırır.',
      },
      {
        q: 'TYT ve AYT’ye aynı anda mı çalışılmalı?',
        a: 'İlk dönem TYT ağırlıklı, ikinci dönem AYT ağırlıklı çalışmak çoğu öğrenci için en verimli plandır. Alan derslerinin tamamen bırakılmaması gerekir.',
      },
      {
        q: "Florya Sevinç VİP'te mezun programı nasıl işliyor?",
        a: 'Mezun programımızda haftalık 20 saat ders, haftalık deneme ve analiz, birebir ders, Baykuş Kütüphane etüt programı ve bireysel rehberlik yer alır.',
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDateTR(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
