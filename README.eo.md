# Arbore — loka genealogio

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila · **Senrete:** tute

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore estas genealogia programo, kiu funkcias tute en la retumilo: personoj (pluraj nomoj, knabinaj nomoj, nekompletaj datoj, lokoj, profesioj, propr-difinitaj eventoj, notoj, fontoj, etikedoj, malgrandaj fotoj), familioj (partneroj, speco de unuiĝo, biologiaj/adoptitaj/duongepatraj infanoj, geedziĝo kaj eksgeedziĝo), enporto/elporto de GEDCOM 5.5.1, SVG-diagramoj (praavoj en 3–7 generacioj, posteuloj, sablohorloĝo, ventumilo), persona fiŝo, tempolinio, listo de lokoj, kalkulilo de parenceco kun rumana terminologio, kaj kontroloj de datuma kvalito (duplikatoj, malkongruoj, kunfandado kun malfarebleco).

![ekrankopio](screenshot.en.png)

**Vivanta aplikaĵo:** https://chiuta.github.io/apps/Arbore/

## Kiel uzi

1. Premu **Load example** (fikcia familio) aŭ **Data and export → Import** por dosiero `.ged` / `.fff.json`; aŭ aldonu homojn per **+ Person**.
2. **Homoj**: serĉo (nomo, jaro, loko, etikedo), filtriloj, persona fiŝo kun eventoj, gepatroj, gefratoj, unuiĝoj kaj infanoj.
3. **Diagramoj**: elektu la bazan personon, la specon kaj la nombron de generacioj. Sagoj = movi inter personoj, Enter = re-centrigi, Shift+Enter = persona fiŝo, `+`/`-`/`0` = zomi/adapti; muso (treni, rado) kaj tuŝo (ŝovi, pinĉi). Elporto al SVG/PNG, presado (ankaŭ sur pluraj paĝoj laŭ skalo 1:1).
4. **Parenceco**: elektu du personojn; la rezulto donas la rumanan terminon, la kanonan kaj civilan gradon, kaj la klarigitan vojon.
5. **Datuma kvalito**: lanĉu la kontrolojn, malfermu la personon el la raporto, serĉu duplikatojn kaj kunfandu ilin kun **Undo** disponebla.
6. **Datumoj kaj elporto**: laŭvola pasvorta ĉifrado, privatecaj opcioj ĉe elporto, GEDCOM, JSON, CSV, presebla raporto, **Delete everything**.

## Enporto el FamilySearch / MyHeritage, PDF kaj dokumentoj

- Arbore ne konektiĝas al iu ajn reta servo: la enporto funkcias nur el dosiero GEDCOM (.ged), kiun vi mem elŝutas.
- MyHeritage: laŭ gvidilo de triono (Filae), en la retejo malfermu „Family tree” › „Manage trees”, elektu „Export to GEDCOM” kaj alklaku „Begin the export”; la nomoj de la menuoj povas malsami laŭ la tempo aŭ laŭ la lingvo de la retejo.
- FamilySearch: la paĝo FamilySearch Innovate (familysearch.org/innovate/export) deklaras, ke rekta elporto de GEDCOM ne plu estas subtenata; oni elŝutas per partneraj aplikaĵoj de genealogiaj arboj kaj poste enportas ĉi tie la rezultintan dosieron .ged. La proceduroj ŝanĝiĝas: kontrolu la aktualajn paŝojn en la retejo.
- La formato GEDCOM malsamas inter servoj kaj programoj. La enporto ne estis testita per reala elporto el FamilySearch aŭ MyHeritage, do kongrueco ne estas garantiita; la testoj uzas GEDCOM-dosierojn, kiujn ni mem skribis. Post la enporto kontrolu la enportan raporton kaj „Data quality”; por vivantaj personoj uzu maskadon ĉe elporto.
- PDF: premu „Print” kaj elektu „Save as PDF” kiel celon en la presa fenestro de la retumilo. La aplikaĵo ne havas propran PDF-generilon (ĝi restas ununura dosiero sen dependecoj).
- Almetitaj dokumentoj (PDF, bildoj, teksto) estas konservataj en la IndexedDB de la retumilo, kun limoj: 3 MB po dosiero, 10 po persono, 60 MB entute. Ili ne estas ĉifritaj (eĉ ne kiam la arbo estas), ne estas parto de GEDCOM kaj ne estas inkluzivitaj en la JSON-savkopio: elŝutu ilin aparte. Fotoj restas malgrandaj, ene de la arbo; linioj OBJE en GEDCOM estas konservataj ĉe round-trip.

## Kion ĝi NE faras, kaj limoj

- Ĝi ne sinkronigas inter aparatoj kaj ne havas nuban kopion: elportu periode.
- Datumoj loĝas en la retumilo (localStorage, kun IndexedDB kiel rezerva); forviŝo de retejaj datumoj aŭ privata reĝimo povas forigi ilin.
- GEDCOM 5.5.1 UTF-8 por ĉiutaga uzo; ANSEL/ANSI nur minimume, kun averto. GEDCOM 7 kaj ZIP/GEDZIP ne estas subtenataj. Nekonataj etikedoj estas konservataj ĉe round-trip, sed ne estas redakteblaj.
- Ne-gregoriaj kalendaroj estas konservataj kiel teksto kaj aproksimate traktataj en la kontroloj.
- Parencecaj terminoj estas nur en la rumana (la interfaco estas tradukita, la terminologio ne); tre kompleksaj kazoj (ripetaj geedziĝoj inter parencoj) ricevas proksimuman priskribon aŭ la plej mallongan vojon. Tio ne estas jura nek religia konsilo.
- Duplikatoj estas sugestoj; kontrolu antaŭ kunfandi.
- Ne ekzistas mapo (lokoj estas nur listo, sen geokodado).
- Fotoj estas laŭvolaj, regrandigataj ĝis maksimume 400 px kaj konservataj kiel `data:` en la arbo; multaj fotoj okupas grandan parton de la kvoto de la retumilo.
- La ĉifra pasvorto ne estas konservata: **perdita pasvorto = perditaj datumoj**.

## Privateco

Familiaj datumoj estas sentemaj. La aplikaĵo funkcias loke kaj nenion sendas: ĝi ne havas servilon, kontojn, analizon nek retajn petojn (CSP kun `connect-src 'none'`), kaj la rubando supre tion diras. La arbo estas konservata nur en via retumilo, laŭvole ĉifrita per AES-GCM 256 kun ŝlosilo derivita per PBKDF2-SHA256 (310 000 iteracioj, hazarda salo kaj IV). Elportoj (GEDCOM, JSON, CSV, raporto) implicite maskas vivantajn personojn (aŭ tute forigas ilin; laŭvole ankaŭ tiujn naskitajn en la lastaj N jaroj); nemaskita elporto postulas eksplicitan konfirmon. Persono estas konsiderata vivanta se ĝi ne havas mortan registron kaj ne naskiĝis pli ol 110 jarojn antaŭe, krom se oni markis alie permane.

## Subtenataj formatoj

- Enporto: GEDCOM 5.5.1 (`.ged`, UTF-8 kun aŭ sen BOM; minimuma ANSI/ANSEL), `.fff.json` (inkluzive de ĉifrita).
- Elporto: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, linioj ≤ 255 kun CONC/CONT), `.fff.json` (laŭvole ĉifrita), CSV (personoj, familioj), presebla HTML-raporto, SVG, PNG.
- GEDCOM-etikedoj: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN kun DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; la resto estas konservata kiel ĝi estas.
- Dosieroj kun problemoj estas enportataj laŭeble, kun raporto de eraroj kaj avertoj.

## Teknike

Ununura dosiero `index.html`, sen eksteraj bibliotekoj, funkcias senrete el `file://`. Strikta CSP (`default-src 'none'`, skripto kun SHA-256-haŝo, sen `unsafe-eval`, sen enliniaj traktiloj); `style-src 'unsafe-inline'` estas bezonata por la enliniaj stiloj de la SVG-diagramoj, kaj `img-src`/`worker-src` kun `data:`/`blob:` por fotoj kaj PNG-elporto. Analizo de GEDCOM, indeksado, kontroloj kaj duplikatoj funkcias en tempopecoj (sen bloki la interfacon); la listo de personoj estas virtualigita (testita kun 10 000 personoj). La kalkulilo de parenceco trovas la plej proksimajn komunajn prapatrojn, dedukas la gradon (civila = sumo de paŝoj, kanona = maksimumo) kaj aplikas tabelojn de rumanaj terminoj, kun bofamilieco, baptopatroj/baptidoj kaj la plej mallonga vojo kiel rezerva.

Testoj: `node tests/test.mjs` (Playwright/Chromium, reto blokita): starto/CSP, GEDCOM round-trip sur realismaj dosieroj (diakritaj signoj, CONC/CONT, proksimumaj datoj, nekonataj etikedoj, problema dosiero), datoj, parenceco, konsekvenco/duplikatoj/kunfandado, maskado de vivantaj personoj, ĉifrado, 10 000 personoj, diagramoj/klavaro/elporto, axe, horizontala superfluo, temoj.

## Triaj partioj

Neniu kodo de triaj partioj estas uzata.

## Tradukoj

La interfaco disponeblas en ro, en, fr, it, es, pt, hu, de. La tradukoj fr/it/es/pt/hu/de estas maŝinaj kaj ne estis kontrolitaj de denaskaj parolantoj.

## Licenco

MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Historio

- 2.0.0 — 2026-10-26: langeto Rakonto (rakonto, vojo, plano el koordinatoj enmetitaj de la uzanto) kaj kontrolo/riparo de GEDCOM.
- 1.0.0 — 2026-10-14: unua versio.
