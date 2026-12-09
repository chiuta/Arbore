# Arbore — yerli şecere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tolu

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore — bütünley brauzerde çalışqan şecere programıdır: şahıslar (bir qaç ad, qız soyadları, eksik tarihler, yerler, mesleklerı, özel hadiseler, notlar, menbalar, etiketler, küçük fotoğraflar), ailelerı (cümbetler, birlik türü, biyolojik/evlât/üvey balalar, nikâh ve boşanuv), GEDCOM 5.5.1 ithal/ihraç, SVG şemaları (3–7 nesil ecdat, torunlar, qum saatı, yelpençe), şahıs qayıt kartı, zaman çizgisi, yerler cedveli, Rumın terminologiyasını qullanğan aqrabalıq hesaplağıcısı ve malümat saviyesi teşkerüvleri (tekrarlanğanlar, tenaqıslıqlar, keri alınabilir birleştirüv).

![ekran körünişi](screenshot.en.png)

**Canlı ilâve:** https://chiuta.github.io/apps/Arbore/

## Nasıl qullanılır

1. **Load example** (hayalî bir aile) tuşuna yaki `.ged` / `.fff.json` dosyası içün **Data and export → Import** menüsine basıñız; yaki **+ Person** ile adamlar ekleñiz.
2. **Adamlar**: qıdıruv (ad, yıl, yer, etiket), süzgeçler, hadiseler, ana-ata, qardaşlar, birlikler ve balalar ile şahıs qayıt kartı.
3. **Şemalar**: asıl şahısnı, türni ve nesil sayısını sayñız. Oqlar = adamlar arasında keçüv, Enter = yañıdan ortağa qoy, Shift+Enter = qayıt kartı, `+`/`-`/`0` = yaqınlaştır/sığdır; sıçqan (süyrü, tekerlek) ve teqinüv (kaydır, qıstır). SVG/PNG olaraq ihraç, basma (1:1 ölçekte bir qaç sayfağa da).
4. **Aqrabalıq**: eki adamnı sayñız; netice Rumın terminini, qanonik ve medeniy derecesini ve añlatılğan yolnı berir.
5. **Malümat saviyesi**: teşkerüvlerni çalıştırıñız, şahısnı hesabattan açıñız, tekrarlanğanlarnı qıdırıñız ve **Undo** imkânı ile birleştiriñiz.
6. **Malümat ve ihraç**: istege bağlı parol ile şifrelev, ihraç vaqtında hususiylik secenekleri, GEDCOM, JSON, CSV, basma hesabat, **Delete everything**.

## FamilySearch / MyHeritage, PDF ve vesiqalardan ithal

- Arbore hiç bir onlayn hızmetke bağlanmay: ithal yalıñız ozüñiz yüklegen GEDCOM (.ged) dosyasından çalışır.
- MyHeritage: üçünci taraf rehberine (Filae) köre, saytta “Family tree” › “Manage trees” yolunı açıñız, “Export to GEDCOM” saylañız ve “Begin the export” tuşuna basıñız; menü adları zaman ile yaki sayt tili ile deñişebilir.
- FamilySearch: FamilySearch Innovate sayfası (familysearch.org/innovate/export) toğrudan GEDCOM ihracı artıq desteklenmegenini bildirir; şerik şecere ilâvelerı vasıtasınen yükleysiñiz, soñra çıqqan .ged dosyasını bu yerge ithal etesiñiz. Usullar deñişir: ağımdaki adımlarnı saytta teşkeriñiz.
- GEDCOM formatı hızmetler ve programlar arasında farqlıdır. İthal FamilySearch yaki MyHeritage’den alınğan haqiqiy ihraç ile sınalmağan, onıñ içün uyğunlıq temin etilmey; sınavlar ozümiz yazğan GEDCOM dosyalarını qullanır. İthaldan soñ ithal hesabatını ve “Data quality” bölümini teşkeriñiz; yaşağan adamlar içün ihraç vaqtında maskelemeni qullanıñız.
- PDF: “Print” tuşuna basıñız ve brauzernen basma penceresinde maqsat olaraq “Save as PDF” saylañız. İlâvede ozünıñ PDF yaratıcısı yoq (bir dosya ve bağlılıqsız qala).
- Ekli vesiqalar (PDF, resimler, metin) brauzernıñ IndexedDB’sinde şu hudutlar ile saqlanır: dosya başına 3 MB, şahıs başına 10, cemi 60 MB. Olar şifrelenmey (terek şifreli olsa bile), GEDCOM’nıñ parçası degil ve JSON zapas nusxasına kirmeyler: olarnı ayrı yükleñiz. Fotoğraflar küçük qala, terekniñ içinde; GEDCOM’daki OBJE satırları ğidiş-qaytış (round-trip) vaqtında saqlanır.

## Neni ETMEY ve hudutlar

- Aygıtlar arasında eşleşmey ve bulut nusxası yoq: muntazam ihraç etiñiz.
- Malümat brauzerde turır (localStorage, zapas olaraq IndexedDB); sayt malümatını temizlemek yaki hususiy rejim olarnı yoq etebilir.
- Künlük qullanuv içün GEDCOM 5.5.1 UTF-8; ANSEL/ANSI yalıñız asgariy, kütüv ile. GEDCOM 7 ve ZIP/GEDZIP desteklenmey. Namalüm etiketler ğidiş-qaytışta saqlanır, amma tahrir etilmey.
- Grigorian olmağan taqvimler metin olaraq saqlanır ve teşkerüvlerde yaqınlaştırılğan şekilde işlenir.
- Aqrabalıq terminleri yalıñız Rumın tilindedir (arayüz tercime etilgen, terminologiya degil); pek murekkep alâtlar (aqrabalar arasında tekrarlanğan nikâhlar) yaqınlaştırılğan tasvir yaki eñ qısqa yol ala. Bu, uquqiy yaki dinî teklif degil.
- Tekrarlanğanlar teklifler sayıla; birleştirmezden evel teşkeriñiz.
- Hartası yoq (yerler yalıñız cedvel, coğrafiy kodlevsiz).
- Fotoğraflar istege bağlı, eñ çoq 400 px’ge qadar kiçiltilir ve terekte `data:` olaraq saqlanır; çoq fotoğraf brauzer kvotasınıñ bir çoq qısmını ala.
- Şifrelev parolı saqlanmay: **yoğaltılğan parol = yoğaltılğan malümat**.

## Hususiylik

Aile malümatı nazik. İlâve yerli çalışa ve hiç bir şey yibermey: serveri, hesapları, analitikası yaki ağ talapları yoq (`connect-src 'none'` ile CSP) ve yuqarıdaki baner bunı bildire. Terek yalıñız brauzeriñizde saqlana, istege bağlı olaraq PBKDF2-SHA256 (310.000 tekrarlav, tesadüfiy tuz ve IV) ile çıqarılğan açar ile AES-GCM 256 qullanılıp şifrelene. İhraçlar (GEDCOM, JSON, CSV, hesabat) yaşağan şahısları kerçekleşken olaraq maskeleyler (yaki tamamen çıqarıp taşlaylar; istege bağlı olaraq soñki N yılda doğğanlarnı da); maskelenmegen ihraç açıq tasdıq talap ete. Ölüm qayıdı olmağan ve 110 yıldan evel doğmağan şahıs, qolnen işaretlenmese, yaşağan sayıla.

## Desteklengen formatlar

- İthal: GEDCOM 5.5.1 (`.ged`, BOM ile yaki BOM olmadan UTF-8; asgariy ANSI/ANSEL), `.fff.json` (şifrelengenler de).
- İhraç: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, CONC/CONT ile satırlar ≤ 255), `.fff.json` (istege bağlı şifreli), CSV (şahıslar, ailelerı), basma HTML hesabatı, SVG, PNG.
- GEDCOM etiketleri: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, DATE/PLAC/NOTE/SOUR ile BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; qalğanı olğanı kibi saqlanır.
- Problemli dosyalar mümkün qadar ithal etile, hata ve kütüv hesabatı ile.

## Teknik

Bir `index.html` dosyası, haricî kütüphane yoq, `file://` üzerinden oflayn çalışa. Qattı CSP (`default-src 'none'`, SHA-256 hash ile skript, `unsafe-eval` yoq, satır içi işleyici yoq); SVG şemalarınıñ satır içi stilleri içün `style-src 'unsafe-inline'`, fotoğraflar ve PNG ihracı içün `data:`/`blob:` ile `img-src`/`worker-src` kerek. GEDCOM tahlili, indekslev, teşkerüvler ve tekrarlanğanlar zaman parçalarında çalışa (arayüzni bloklamadan); adamlar cedveli virtuallaştırılğan (10.000 şahıs ile sınalğan). Aqrabalıq hesaplağıcısı eñ yaqın ortaq ecdatlarnı tapa, dereceni çıqara (medeniy = adımlar cemi, qanonik = eñ büyügi) ve Rumın termin cedvellerini, quda-andalıqnı, vaftiz ata-analarnı/vaftiz balalarnı ve zapas olaraq eñ qısqa yolnı qullana.

Sınavlar: `node tests/test.mjs` (Playwright/Chromium, ağ bloklanğan): başlanuv/CSP, haqiqiy dosyalarda GEDCOM ğidiş-qaytışı (diakritik, CONC/CONT, yaqınlaştırılğan tarihler, namalüm etiketler, problemli bir dosya), tarihler, aqrabalıq, tutarlılıq/tekrarlanğanlar/birleştirüv, yaşağan şahısnıñ maskelenüvi, şifrelev, 10.000 şahıs, şemalar/klaviatura/ihraç, axe, ufuqiy taşuv, temalar.

## Üçünci taraflar

Üçünci taraf kodu qullanılmay.

## Tercimeler

Arayüz ro, en, fr, it, es, pt, hu, de tillerinde bar. fr/it/es/pt/hu/de tercimeleri maşina tercimesidir ve ana tili olğan insanlar tarafından teşkerilmegen.

## Lisenziya

MIT — deponıñ kökündeki `LICENSE` dosyasına baqıñız.

## Tarih

- 2.0.0 — 2026-10-26: Story sekmesi (hikâye, güzergâh, qullanıcı kirsetken koordinatlardan plan) ve GEDCOM teşkerüvi/tüzetüvi.
- 1.0.0 — 2026-10-14: ilk versiya.
