# Arbore — lokalna genealogija

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilno · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore je genealoški program koji radi u cijelosti u pregledniku: osobe (više imena, djevojačka prezimena, nepotpuni datumi, mjesta, zanimanja, prilagođeni događaji, bilješke, izvori, oznake, male fotografije), obitelji (partneri, vrsta zajednice, biološka/posvojena/pastorčad, brak i razvod), uvoz/izvoz GEDCOM 5.5.1, SVG dijagrami (preci kroz 3–7 generacija, potomci, pješčani sat, lepeza), osobni karton, vremenska crta, popis mjesta, kalkulator srodstva koji koristi rumunjsku terminologiju te provjere kvalitete podataka (duplikati, nedosljednosti, spajanje uz mogućnost poništavanja).

![snimka zaslona](screenshot.en.png)

**Aplikacija uživo:** https://chiuta.github.io/apps/Arbore/

## Kako se koristi

1. Pritisnite **Load example** (izmišljena obitelj) ili **Data and export → Import** za datoteku `.ged` / `.fff.json`; ili dodajte osobe pomoću **+ Person**.
2. **Osobe**: pretraživanje (ime, godina, mjesto, oznaka), filtri, osobni karton s događajima, roditeljima, braćom i sestrama, zajednicama i djecom.
3. **Dijagrami**: odaberite osnovnu osobu, vrstu i broj generacija. Strelice = kretanje među osobama, Enter = ponovno centriranje, Shift+Enter = osobni karton, `+`/`-`/`0` = zumiranje/prilagodba; miš (povlačenje, kotačić) i dodir (pomicanje, štipanje). Izvoz u SVG/PNG, ispis (i na više stranica u omjeru 1:1).
4. **Srodstvo**: odaberite dvije osobe; rezultat daje rumunjski izraz, kanonski i građanski stupanj te objašnjen put.
5. **Kvaliteta podataka**: pokrenite provjere, otvorite osobu iz izvješća, potražite duplikate i spojite ih uz dostupno **Undo**.
6. **Podaci i izvoz**: neobvezno šifriranje lozinkom, mogućnosti privatnosti pri izvozu, GEDCOM, JSON, CSV, izvješće za ispis, **Delete everything**.

## Uvoz iz FamilySearcha / MyHeritagea, PDF i dokumenti

- Arbore se ne povezuje ni s jednom internetskom uslugom: uvoz radi samo iz GEDCOM (.ged) datoteke koju sami preuzmete.
- MyHeritage: prema vodiču treće strane (Filae), na stranici otvorite „Family tree” › „Manage trees”, odaberite „Export to GEDCOM” i kliknite „Begin the export”; nazivi izbornika mogu se s vremenom ili ovisno o jeziku stranice razlikovati.
- FamilySearch: stranica FamilySearch Innovate (familysearch.org/innovate/export) navodi da izravan izvoz GEDCOM-a više nije podržan; preuzimate putem partnerskih aplikacija za obiteljsko stablo, a zatim ovdje uvozite dobivenu .ged datoteku. Postupci se mijenjaju: provjerite aktualne korake na stranici.
- Format GEDCOM razlikuje se među uslugama i programima. Uvoz nije testiran sa stvarnim izvozom iz FamilySearcha ili MyHeritagea, pa kompatibilnost nije zajamčena; testovi koriste GEDCOM datoteke koje smo sami napisali. Nakon uvoza provjerite izvješće o uvozu i „Data quality”; za žive osobe pri izvozu koristite maskiranje.
- PDF: pritisnite „Print” i u prozoru ispisa preglednika kao odredište odaberite „Save as PDF”. Aplikacija nema vlastiti generator PDF-a (ostaje jedna datoteka bez ovisnosti).
- Priloženi dokumenti (PDF, slike, tekst) čuvaju se u IndexedDB-u preglednika, uz ograničenja: 3 MB po datoteci, 10 po osobi, ukupno 60 MB. Nisu šifrirani (čak ni kad je stablo), nisu dio GEDCOM-a i nisu uključeni u JSON sigurnosnu kopiju: preuzmite ih zasebno. Fotografije ostaju male, unutar stabla; retci OBJE u GEDCOM-u čuvaju se pri povratnom prijenosu (round-trip).

## Što NE radi i ograničenja

- Ne sinkronizira se među uređajima i nema kopije u oblaku: izvozite povremeno.
- Podaci se nalaze u pregledniku (localStorage, uz IndexedDB kao zamjenu); brisanje podataka stranice ili privatni način rada mogu ih ukloniti.
- GEDCOM 5.5.1 UTF-8 za svakodnevnu upotrebu; ANSEL/ANSI samo minimalno, uz upozorenje. GEDCOM 7 i ZIP/GEDZIP nisu podržani. Nepoznate oznake čuvaju se pri povratnom prijenosu, ali se ne mogu uređivati.
- Negregorijanski kalendari čuvaju se kao tekst i u provjerama se tretiraju približno.
- Izrazi srodstva samo su na rumunjskom (sučelje je prevedeno, terminologija nije); vrlo složeni slučajevi (ponovljeni brakovi među rođacima) dobivaju približan opis ili najkraći put. Ovo nije pravni ni vjerski savjet.
- Duplikati su prijedlozi; provjerite prije spajanja.
- Nema karte (mjesta su samo popis, bez geokodiranja).
- Fotografije su neobvezne, smanjuju se na najviše 400 px i pohranjuju kao `data:` u stablu; mnogo fotografija zauzima velik dio kvote preglednika.
- Lozinka za šifriranje se ne pohranjuje: **izgubljena lozinka = izgubljeni podaci**.

## Privatnost

Obiteljski podaci su osjetljivi. Aplikacija radi lokalno i ništa ne šalje: nema poslužitelja, računa, analitike ni mrežnih zahtjeva (CSP s `connect-src 'none'`), a natpis na vrhu to i navodi. Stablo se sprema samo u vaš preglednik, neobvezno šifrirano algoritmom AES-GCM 256 ključem izvedenim pomoću PBKDF2-SHA256 (310 000 iteracija, nasumična sol i IV). Izvozi (GEDCOM, JSON, CSV, izvješće) prema zadanim postavkama maskiraju žive osobe (ili ih potpuno uklanjaju; neobvezno i one rođene unatrag zadnjih N godina); nemaskirani izvoz zahtijeva izričitu potvrdu. Osoba se smatra živom ako nema zapis o smrti i nije rođena prije više od 110 godina, osim ako je ručno označena.

## Podržani formati

- Uvoz: GEDCOM 5.5.1 (`.ged`, UTF-8 s BOM-om ili bez njega; minimalno ANSI/ANSEL), `.fff.json` (uključujući šifrirani).
- Izvoz: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, retci ≤ 255 uz CONC/CONT), `.fff.json` (neobvezno šifriran), CSV (osobe, obitelji), HTML izvješće za ispis, SVG, PNG.
- GEDCOM oznake: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN s DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; ostalo se čuva onako kako jest.
- Datoteke s problemima uvoze se koliko je moguće, uz izvješće o pogreškama i upozorenjima.

## Tehnički podaci

Jedna datoteka `index.html`, bez vanjskih biblioteka, radi izvan mreže iz `file://`. Stroga CSP (`default-src 'none'`, skripta s SHA-256 sažetkom, bez `unsafe-eval`, bez umetnutih rukovatelja); `style-src 'unsafe-inline'` potreban je za umetnute stilove SVG dijagrama, a `img-src`/`worker-src` s `data:`/`blob:` za fotografije i PNG izvoz. Parsiranje GEDCOM-a, indeksiranje, provjere i duplikati izvode se u vremenskim odsječcima (bez blokiranja sučelja); popis osoba je virtualiziran (testirano s 10 000 osoba). Kalkulator srodstva pronalazi najbliže zajedničke pretke, izvodi stupanj (građanski = zbroj koraka, kanonski = maksimum) i primjenjuje tablice rumunjskih izraza, uz tazbinu, kumove/kumčad i najkraći put kao zamjensko rješenje.

Testovi: `node tests/test.mjs` (Playwright/Chromium, mreža blokirana): pokretanje/CSP, povratni prijenos GEDCOM-a na realističnim datotekama (dijakritici, CONC/CONT, približni datumi, nepoznate oznake, problematična datoteka), datumi, srodstvo, dosljednost/duplikati/spajanje, maskiranje živih osoba, šifriranje, 10 000 osoba, dijagrami/tipkovnica/izvoz, axe, vodoravno prelijevanje, teme.

## Treće strane

Ne koristi se kôd trećih strana.

## Prijevodi

Sučelje je dostupno na ro, en, fr, it, es, pt, hu, de. Prijevodi fr/it/es/pt/hu/de strojni su i nisu ih provjerili izvorni govornici.

## Licenca

MIT — pogledajte datoteku `LICENSE` u korijenu repozitorija.

## Povijest

- 2.0.0 — 2026-10-26: kartica Priča (pripovijest, ruta, plan iz koordinata koje unese korisnik) te provjera i popravak GEDCOM-a.
- 1.0.0 — 2026-10-14: prva verzija.
