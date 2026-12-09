# Arbore — yerel soy ağacı

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore, tamamen tarayıcıda çalışan bir soy ağacı programıdır: kişiler (birden çok ad, kızlık soyadları, eksik tarihler, yerler, meslekler, özel olaylar, notlar, kaynaklar, etiketler, küçük fotoğraflar), aileler (eşler, birliktelik türü, biyolojik/evlatlık/üvey çocuklar, evlilik ve boşanma), GEDCOM 5.5.1 içe/dışa aktarma, SVG şemaları (3–7 kuşak atalar, torunlar, kum saati, yelpaze), kişi kayıt kartı, zaman çizelgesi, yer listesi, Romen terminolojisini kullanan bir akrabalık hesaplayıcısı ve veri kalitesi denetimleri (yinelenenler, tutarsızlıklar, geri alınabilir birleştirme).

![ekran görüntüsü](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Arbore/

## Nasıl kullanılır

1. **Load example** (kurgusal bir aile) düğmesine ya da bir `.ged` / `.fff.json` dosyası için **Data and export → Import** seçeneğine basın; ya da **+ Person** ile kişi ekleyin.
2. **Kişiler**: arama (ad, yıl, yer, etiket), süzgeçler, olaylar, ebeveynler, kardeşler, birliktelikler ve çocuklarla kişi kayıt kartı.
3. **Şemalar**: temel kişiyi, türü ve kuşak sayısını seçin. Oklar = kişiler arasında gezinme, Enter = yeniden ortala, Shift+Enter = kayıt kartı, `+`/`-`/`0` = yakınlaştır/sığdır; fare (sürükle, tekerlek) ve dokunma (kaydır, kıstır). SVG/PNG olarak dışa aktarma, yazdırma (1:1 ölçekte birkaç sayfaya yayarak da).
4. **Akrabalık**: iki kişi seçin; sonuç Romence terimi, kanonik ve medeni dereceyi ve açıklanmış yolu verir.
5. **Veri kalitesi**: denetimleri çalıştırın, rapordan kişiyi açın, yinelenenleri arayın ve **Undo** olanağıyla birleştirin.
6. **Veri ve dışa aktarma**: isteğe bağlı parolayla şifreleme, dışa aktarırken gizlilik seçenekleri, GEDCOM, JSON, CSV, yazdırılabilir rapor, **Delete everything**.

## FamilySearch / MyHeritage, PDF ve belgelerden içe aktarma

- Arbore hiçbir çevrimiçi hizmete bağlanmaz: içe aktarma yalnızca kendi indirdiğiniz bir GEDCOM (.ged) dosyasından çalışır.
- MyHeritage: üçüncü taraf bir kılavuza (Filae) göre, sitede “Family tree” › “Manage trees” yolunu açın, “Export to GEDCOM” seçeneğini seçin ve “Begin the export” düğmesine tıklayın; menü adları zamanla veya site diline göre değişebilir.
- FamilySearch: FamilySearch Innovate sayfası (familysearch.org/innovate/export) doğrudan GEDCOM dışa aktarımının artık desteklenmediğini belirtir; iş ortağı soy ağacı uygulamaları üzerinden indirir, ardından ortaya çıkan .ged dosyasını buraya aktarırsınız. Yöntemler değişir: güncel adımları sitede kontrol edin.
- GEDCOM biçimi hizmetler ve programlar arasında farklılık gösterir. İçe aktarma, FamilySearch veya MyHeritage’den alınmış gerçek bir dışa aktarımla sınanmamıştır, bu nedenle uyumluluk garanti edilmez; testler kendi yazdığımız GEDCOM dosyalarını kullanır. İçe aktarmadan sonra içe aktarma raporunu ve “Data quality” bölümünü kontrol edin; yaşayan kişiler için dışa aktarırken maskelemeyi kullanın.
- PDF: “Print” düğmesine basın ve tarayıcının yazdırma penceresinde hedef olarak “Save as PDF” seçeneğini seçin. Uygulamanın kendi PDF üreticisi yoktur (tek dosya ve bağımlılıksız kalır).
- Eklenen belgeler (PDF, görüntüler, metin) tarayıcının IndexedDB’sinde, şu sınırlarla saklanır: dosya başına 3 MB, kişi başına 10, toplamda 60 MB. Şifrelenmezler (ağaç şifreli olsa bile), GEDCOM’un parçası değildirler ve JSON yedeğine dahil edilmezler: bunları ayrıca indirin. Fotoğraflar küçük kalır ve ağacın içinde durur; GEDCOM’daki OBJE satırları gidiş-dönüşte (round-trip) korunur.

## Neyi YAPMAZ ve sınırlar

- Cihazlar arasında eşitleme yapmaz ve bulut kopyası yoktur: düzenli aralıklarla dışa aktarın.
- Veriler tarayıcıda durur (localStorage, yedek olarak IndexedDB); site verilerini temizlemek veya gizli mod bunları silebilir.
- Günlük kullanım için GEDCOM 5.5.1 UTF-8; ANSEL/ANSI yalnızca asgari düzeyde, uyarıyla. GEDCOM 7 ve ZIP/GEDZIP desteklenmez. Bilinmeyen etiketler gidiş-dönüşte korunur ama düzenlenemez.
- Miladi olmayan takvimler metin olarak saklanır ve denetimlerde yaklaşık olarak ele alınır.
- Akrabalık terimleri yalnızca Romencedir (arayüz çevrilmiştir, terminoloji çevrilmemiştir); çok karmaşık durumlar (akrabalar arasında tekrarlanan evlilikler) yaklaşık bir açıklama veya en kısa yolu alır. Bu, hukuki ya da dinî bir tavsiye değildir.
- Yinelenenler önerilerdir; birleştirmeden önce kontrol edin.
- Harita yoktur (yerler yalnızca bir listedir, coğrafi kodlama yoktur).
- Fotoğraflar isteğe bağlıdır, en çok 400 px’e küçültülür ve ağaçta `data:` olarak saklanır; çok sayıda fotoğraf tarayıcı kotasının büyük kısmını kaplar.
- Şifreleme parolası saklanmaz: **kaybedilen parola = kaybedilen veri**.

## Gizlilik

Aile verileri hassastır. Uygulama yerel olarak çalışır ve hiçbir şey göndermez: sunucusu, hesapları, analitiği veya ağ istekleri yoktur (`connect-src 'none'` ile CSP) ve en üstteki başlık bunu belirtir. Ağaç yalnızca tarayıcınıza kaydedilir; isteğe bağlı olarak PBKDF2-SHA256 (310.000 yineleme, rastgele salt ve IV) ile türetilmiş bir anahtarla AES-GCM 256 kullanılarak şifrelenir. Dışa aktarımlar (GEDCOM, JSON, CSV, rapor) yaşayan kişileri varsayılan olarak maskeler (veya tamamen çıkarır; isteğe bağlı olarak son N yılda doğanları da); maskelenmemiş dışa aktarım açık onay gerektirir. Ölüm kaydı olmayan ve 110 yıldan daha uzun süre önce doğmamış bir kişi, elle işaretlenmedikçe yaşıyor sayılır.

## Desteklenen biçimler

- İçe aktarma: GEDCOM 5.5.1 (`.ged`, BOM’lu veya BOM’suz UTF-8; asgari ANSI/ANSEL), `.fff.json` (şifreli olanlar dahil).
- Dışa aktarma: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, CONC/CONT ile satırlar ≤ 255), `.fff.json` (isteğe bağlı şifreli), CSV (kişiler, aileler), yazdırılabilir HTML raporu, SVG, PNG.
- GEDCOM etiketleri: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, DATE/PLAC/NOTE/SOUR ile BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; geri kalanı olduğu gibi korunur.
- Sorunlu dosyalar mümkün olduğunca içe aktarılır ve hata ile uyarıların raporu verilir.

## Teknik

Tek bir `index.html` dosyası, harici kitaplık yok, `file://` üzerinden çevrimdışı çalışır. Sıkı CSP (`default-src 'none'`, SHA-256 özetli betik, `unsafe-eval` yok, satır içi işleyici yok); SVG şemalarının satır içi stilleri için `style-src 'unsafe-inline'`, fotoğraflar ve PNG dışa aktarımı için `data:`/`blob:` ile `img-src`/`worker-src` gereklidir. GEDCOM ayrıştırma, dizinleme, denetimler ve yinelenenler zaman dilimlerinde çalışır (arayüzü engellemeden); kişi listesi sanallaştırılmıştır (10.000 kişiyle sınanmıştır). Akrabalık hesaplayıcısı en yakın ortak ataları bulur, dereceyi çıkarır (medeni = adımların toplamı, kanonik = en büyüğü) ve Romence terim tablolarını, kayın/sıhrî akrabalığı, vaftiz ebeveynleri/vaftiz çocuklarını ve yedek olarak en kısa yolu uygular.

Testler: `node tests/test.mjs` (Playwright/Chromium, ağ engelli): açılış/CSP, gerçekçi dosyalarda GEDCOM gidiş-dönüşü (aksanlı harfler, CONC/CONT, yaklaşık tarihler, bilinmeyen etiketler, sorunlu bir dosya), tarihler, akrabalık, tutarlılık/yinelenenler/birleştirme, yaşayan kişilerin maskelenmesi, şifreleme, 10.000 kişi, şemalar/klavye/dışa aktarma, axe, yatay taşma, temalar.

## Üçüncü taraflar

Üçüncü taraf kod kullanılmamaktadır.

## Çeviriler

Arayüz ro, en, fr, it, es, pt, hu, de dillerinde mevcuttur. fr/it/es/pt/hu/de çevirileri makine çevirisidir ve ana dili konuşanlarca denetlenmemiştir.

## Lisans

MIT — deponun kökündeki `LICENSE` dosyasına bakın.

## Geçmiş

- 2.0.0 — 2026-10-26: Story sekmesi (anlatı, güzergâh, kullanıcının girdiği koordinatlardan plan) ve GEDCOM denetimi/onarımı.
- 1.0.0 — 2026-10-14: ilk sürüm.
