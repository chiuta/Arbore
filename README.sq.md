# Arbore — gjenealogji lokale

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** plotësisht

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore është një program gjenealogjik që funksionon tërësisht në shfletues: persona (emra të shumëfishtë, mbiemra të vajzërisë, data jo të plota, vende, profesione, ngjarje të personalizuara, shënime, burime, etiketa, foto të vogla), familje (partnerë, lloji i bashkimit, fëmijë biologjikë/të birësuar/njerkë, martesë dhe divorc), import/eksport GEDCOM 5.5.1, grafikë SVG (paraardhës në 3–7 breza, pasardhës, orë rëre, erashkë), kartelë personale, vijë kohore, listë vendesh, llogaritës i lidhjeve të farefisnisë me terminologji rumune dhe kontrolle të cilësisë së të dhënave (dublikata, mospërputhje, bashkim me mundësi zhbërjeje).

![pamje ekrani](screenshot.en.png)

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/apps/Arbore/

## Si përdoret

1. Shtypni **Load example** (një familje imagjinare) ose **Data and export → Import** për një skedar `.ged` / `.fff.json`; ose shtoni persona me **+ Person**.
2. **Persona**: kërkim (emër, vit, vend, etiketë), filtra, kartelë personale me ngjarje, prindër, vëllezër e motra, bashkime dhe fëmijë.
3. **Grafikë**: zgjidhni personin bazë, llojin dhe numrin e brezave. Shigjetat = lëvizje midis personave, Enter = ricentrim, Shift+Enter = kartela personale, `+`/`-`/`0` = zmadhim/përshtatje; maus (tërheqje, rrotëz) dhe prekje (zhvendosje, pinçim). Eksport në SVG/PNG, printim (edhe në disa faqe në shkallë 1:1).
4. **Farefisnia**: zgjidhni dy persona; rezultati jep termin rumun, shkallën kanonike dhe civile dhe rrugën e shpjeguar.
5. **Cilësia e të dhënave**: ekzekutoni kontrollet, hapni personin nga raporti, kërkoni dublikata dhe bashkojini me **Undo** në dispozicion.
6. **Të dhënat dhe eksporti**: enkriptim opsional me fjalëkalim, opsione privatësie gjatë eksportit, GEDCOM, JSON, CSV, raport i printueshëm, **Delete everything**.

## Importi nga FamilySearch / MyHeritage, PDF dhe dokumente

- Arbore nuk lidhet me asnjë shërbim në internet: importi funksionon vetëm nga një skedar GEDCOM (.ged) që e shkarkoni vetë.
- MyHeritage: sipas një udhëzuesi të palës së tretë (Filae), në faqe hapni „Family tree” › „Manage trees”, zgjidhni „Export to GEDCOM” dhe klikoni „Begin the export”; emrat e menuve mund të ndryshojnë me kohën ose sipas gjuhës së faqes.
- FamilySearch: faqja FamilySearch Innovate (familysearch.org/innovate/export) thotë se eksporti i drejtpërdrejtë GEDCOM nuk mbështetet më; shkarkimi bëhet përmes aplikacioneve partnere të pemëve familjare, pastaj skedari .ged që rezulton importohet këtu. Procedurat ndryshojnë: kontrolloni hapat aktualë në faqe.
- Formati GEDCOM ndryshon midis shërbimeve dhe programeve. Importi nuk është testuar me një eksport real nga FamilySearch ose MyHeritage, prandaj përputhshmëria nuk garantohet; testet përdorin skedarë GEDCOM që i kemi shkruar vetë. Pas importit, kontrolloni raportin e importit dhe „Data quality”; për persona të gjallë përdorni maskimin gjatë eksportit.
- PDF: shtypni „Print” dhe zgjidhni „Save as PDF” si destinacion në dritaren e printimit të shfletuesit. Aplikacioni nuk ka gjenerator të vetin PDF (mbetet një skedar i vetëm pa varësi).
- Dokumentet e bashkëngjitura (PDF, imazhe, tekst) ruhen në IndexedDB të shfletuesit, me kufizime: 3 MB për skedar, 10 për person, 60 MB gjithsej. Nuk janë të enkriptuara (as kur pema është), nuk janë pjesë e GEDCOM dhe nuk përfshihen në kopjen rezervë JSON: shkarkojini veçmas. Fotot mbeten të vogla, brenda pemës; rreshtat OBJE në GEDCOM ruhen gjatë round-trip.

## Çfarë NUK bën, dhe kufizime

- Nuk sinkronizon midis pajisjeve dhe nuk ka kopje në re: eksportoni periodikisht.
- Të dhënat ndodhen në shfletues (localStorage, me IndexedDB si rezervë); pastrimi i të dhënave të faqes ose modaliteti privat mund t'i heqin.
- GEDCOM 5.5.1 UTF-8 për përdorim të përditshëm; ANSEL/ANSI vetëm minimalisht, me paralajmërim. GEDCOM 7 dhe ZIP/GEDZIP nuk mbështeten. Etiketat e panjohura ruhen gjatë round-trip, por nuk redaktohen.
- Kalendarët jo-gregorianë ruhen si tekst dhe trajtohen përafërsisht në kontrolle.
- Termat e farefisnisë janë vetëm në rumanisht (ndërfaqja është përkthyer, terminologjia jo); rastet shumë komplekse (martesa të përsëritura midis të afërmve) marrin një përshkrim të përafërt ose rrugën më të shkurtër. Ky nuk është këshillë ligjore apo fetare.
- Dublikatat janë sugjerime; kontrolloni para se të bashkoni.
- Nuk ka hartë (vendet janë vetëm një listë, pa gjeokodim).
- Fotot janë opsionale, ripërmasohen në maksimum 400 px dhe ruhen si `data:` në pemë; shumë foto zënë një pjesë të madhe të kuotës së shfletuesit.
- Fjalëkalimi i enkriptimit nuk ruhet: **fjalëkalim i humbur = të dhëna të humbura**.

## Privatësia

Të dhënat familjare janë të ndjeshme. Aplikacioni funksionon lokalisht dhe nuk dërgon asgjë: nuk ka server, llogari, analitikë ose kërkesa rrjeti (CSP me `connect-src 'none'`), dhe banderola lart e thotë këtë. Pema ruhet vetëm në shfletuesin tuaj, opsionalisht e enkriptuar me AES-GCM 256 me një çelës të nxjerrë përmes PBKDF2-SHA256 (310 000 përsëritje, kripë dhe IV të rastësishme). Eksportet (GEDCOM, JSON, CSV, raport) maskojnë si parazgjedhje personat e gjallë (ose i heqin plotësisht; opsionalisht edhe të lindurit në N vitet e fundit); një eksport pa maskim kërkon konfirmim të shprehur. Një person konsiderohet i gjallë nëse nuk ka regjistrim vdekjeje dhe nuk ka lindur më shumë se 110 vjet më parë, përveçse nëse është shënuar manualisht.

## Formatet e mbështetura

- Import: GEDCOM 5.5.1 (`.ged`, UTF-8 me ose pa BOM; ANSI/ANSEL minimalisht), `.fff.json` (përfshirë të enkriptuarin).
- Eksport: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, rreshta ≤ 255 me CONC/CONT), `.fff.json` (opsionalisht i enkriptuar), CSV (persona, familje), raport HTML i printueshëm, SVG, PNG.
- Etiketat GEDCOM: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN me DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; pjesa tjetër ruhet siç është.
- Skedarët me probleme importohen sa më shumë që është e mundur, me një raport gabimesh dhe paralajmërimesh.

## Teknike

Një skedar i vetëm `index.html`, pa biblioteka të jashtme, funksionon jashtë linje nga `file://`. CSP i rreptë (`default-src 'none'`, skript me hash SHA-256, pa `unsafe-eval`, pa trajtues të brendshëm); `style-src 'unsafe-inline'` nevojitet për stilet e brendshme të grafikëve SVG, dhe `img-src`/`worker-src` me `data:`/`blob:` për fotot dhe eksportin PNG. Analizimi i GEDCOM, indeksimi, kontrollet dhe dublikatat ekzekutohen në pjesë kohe (pa bllokuar ndërfaqen); lista e personave është e virtualizuar (testuar me 10 000 persona). Llogaritësi i farefisnisë gjen paraardhësit e përbashkët më të afërt, nxjerr shkallën (civile = shuma e hapave, kanonike = maksimumi) dhe zbaton tabela termash rumunë, me afërsinë me martesë, kumbarët/të pagëzuarit dhe rrugën më të shkurtër si rezervë.

Teste: `node tests/test.mjs` (Playwright/Chromium, rrjeti i bllokuar): nisja/CSP, round-trip GEDCOM në skedarë realistë (diakritikë, CONC/CONT, data të përafërta, etiketa të panjohura, një skedar problematik), data, farefisnia, konsistenca/dublikatat/bashkimi, maskimi i personave të gjallë, enkriptimi, 10 000 persona, grafikët/tastiera/eksporti, axe, mbushja horizontale, temat.

## Palë të treta

Nuk përdoret kod i palëve të treta.

## Përkthime

Ndërfaqja është e disponueshme në ro, en, fr, it, es, pt, hu, de. Përkthimet fr/it/es/pt/hu/de janë të bëra nga makina dhe nuk janë kontrolluar nga folës amtarë.

## Licenca

MIT — shihni skedarin `LICENSE` në rrënjën e depozitës.

## Historiku

- 2.0.0 — 2026-10-26: skeda Histori (rrëfim, itinerar, plan nga koordinatat e futura nga përdoruesi) dhe kontroll/riparim GEDCOM.
- 1.0.0 — 2026-10-14: versioni i parë.
