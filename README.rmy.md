# Arbore — lokalo rodopen

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Applikuime ange:** 2026-11-22

**Stari:** stabilo · **Offline:** sa

Chhibi le interfacoski: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore si programo vash o rodopen so kerela buti sa ande browseri: manusha (but anava, anava katar e chhaj, nasaldyardi data, thana, butya, aver eventurya, notitsi, izvora, etiketi, cinorre fotografiji), familiji (partnerya, soste jekhthanipe, chhave bioloshke/lime/sar-chhave, bijav thaj rodipen), GEDCOM 5.5.1 import/export, SVG diagrami (phure 3–7 generatsiji, chhave, clepsidra, evantaj), lilori vash o manush, timeline, lista le thanengi, kalkulatoro vash o neamo le rumunikane termenenca thaj kontrolurya le datengi (duplikatse, bilachhipen, jekhetanipe le undo-sa).

![screenshot](screenshot.en.png)

**Aplikatsia online:** https://chiuta.github.io/apps/Arbore/

## Sar te kerel pes

1. Dab pe **Load example** (jekh familia kodo nai chachi) vaj pe **Data and export → Import** vash jekh file `.ged` / `.fff.json`; vaj thov manusha le **+ Person**.
2. **Manusha**: rodipen (anav, bersh, than, etiketa), filtre, lilori le manushesko le eventurenca, dadenca, phralenca-pheyenca, jekhthanipenca thaj chhavenca.
3. **Diagrami**: gindisar o bazno manush, o tipo thaj o numero le generatsijengo. Streli = te jas maj dur maskar e manusha, Enter = te thos ando mashkar, Shift+Enter = lilori, `+`/`-`/`0` = zoom/fit; mausi (te ghives, rota) thaj angushta (pan, pinch). Export ando SVG/PNG, printuime (vi pe maj but patrinja ande scara 1:1).
4. **Neamo**: gindisar duj manusha; o rezultato del o rumunikano termeno, o kanonikano thaj civilno grado thaj o drom sikado.
5. **Kvalitate le datengi**: starta le kontrolurya, putr le manushes katar o raporto, rod le duplikatse thaj jekhetan len le **Undo**-sa.
6. **Datsa thaj export**: opsionalo parolasko kriptipen, opsiji privatno kana kerel pes export, GEDCOM, JSON, CSV, raporto vash printuime, **Delete everything**.

## Import katar FamilySearch / MyHeritage, PDF thaj dokumentsa

- Arbore na kerela jekh legatura le khanchi online servitsiosa: o import kerela buti numa katar jekh file GEDCOM (.ged) so tu rutsarea korkoro.
- MyHeritage: sar phenel jekh ghid katar trito (Filae), pe sajto putr “Family tree” › “Manage trees”, gindisar “Export to GEDCOM” thaj dab “Begin the export”; o anava le menuyenge shaj te del pen aver ande vrama vaj le chhibasa le sajtosko.
- FamilySearch: e paji FamilySearch Innovate (familysearch.org/innovate/export) phenel kaj o direktno export GEDCOM na si maj sprijinime; rutsares prekal partnerya aplikatsiji vash familiaresko rukh thaj pale importuis kathe o file .ged so ashilo. E procedurji ruljan: dikh pe sajto e akanutne pasha.
- O formato GEDCOM si aver maskar servitsiji thaj programe. O import na si probuime le jekh chachikano export katar FamilySearch vaj MyHeritage, vaj kodolesa i kompatibilitate na si garantime; o testurya xasnaren file GEDCOM so amen korkoro ramosardam. Palal o import dik o raporto le importosko thaj “Data quality”; vash e dzhide manusha xasna o maskime kana kerel pes export.
- PDF: dab “Print” thaj gindisar “Save as PDF” sar destinatsia ando prozoro le printosko le browserosko. I aplikatsia nai la korkori generatoro vash PDF (ashel jekh file bi dependentsiji).
- E atashime dokumentya (PDF, imagini, text) hasyuvon ando IndexedDB le browserosko, le limitenca: 3 MB pe file, 10 pe manush, 60 MB sa jekhetan. Von na si kriptuime (na vi kana o rukh si), na si ande GEDCOM thaj na si ande backup JSON: rutsar len pe-lende. E fotografiji ashen cinorre, andar o rukh; e rindja OBJE ande GEDCOM ashen ande round-trip.

## So NA kerela, thaj limitsa

- Na sinkronizuil maskar aparatura thaj nai les cloud kopia: kere export ande vrama.
- E datsa hasyuvon ando browseri (localStorage, le IndexedDB sar rezerva); te ushtyarel pes o data le sajtosko vaj o privatno modo shaj te xasaren len.
- GEDCOM 5.5.1 UTF-8 vash sakodivesutno xasnaripen; ANSEL/ANSI numa minimal, le avertismentosa. GEDCOM 7 thaj ZIP/GEDZIP na si sprijinime. E nanashle tagurya ashen ande round-trip numa na shaj te redaktuin pen.
- E kalendarya so na si Gregoriano ashen sar text thaj si dikhle pashal ande kontrolurya.
- E termenya le neamosko si numa ande rumunikani chhib (o interfaco si prevedime, i terminologia na); e but khetane kazusurya (bijava poshtyar le neamura maskar lende) lel jekh pashalo xanyaripen vaj o maj cinoro drom. Kadava na si juridiko vaj religiozno sfato.
- E duplikatse si numa propozitsiji; kontroluis angla o jekhetanipen.
- Nai harta (e thana si numa lista, bi geokodipen).
- E fotografiji si opsionale, cinorrime ji ko 400 px maximum thaj hasyuvde sar `data:` ando rukh; but fotografiji lena but than andar i kvota le browserosko.
- I parola le kriptipnaski na hasyuvel pes: **xasardi parola = xasarde datsa**.

## Privatnipe

E familiarya datsa si delikate. I aplikatsia kerela buti lokalno thaj ni khanchi na bichhavela: nai laki server, kontura, analitika vaj petitsiji ande ret (CSP le `connect-src 'none'`), thaj o baneri opre phenel kadava. O rukh hasyuvel pes numa ando tyo browseri, opsional kriptuime le AES-GCM 256 jekha chaveja sar ashilo prekal PBKDF2-SHA256 (310.000 iteratsiji, kamlipasko salt thaj IV). E exportya (GEDCOM, JSON, CSV, raporto) maskinen implicit e dzhide manusha (vaj len avri tut); opsional vi kodola bijande ande peskere N bershe; jekh export bi maskipen kama jekh phanglo konfirmipen. Jekh manush si dikhlo sar dzhido te nai les ramosardo meripen thaj na si bijando maj but sar 110 bershenca palal, bi te si markuime vastesa.

## Sprijinime formatya

- Import: GEDCOM 5.5.1 (`.ged`, UTF-8 BOM-esa vaj bi BOM; ANSI/ANSEL minimal), `.fff.json` (vi kriptuime).
- Export: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, rindja ≤ 255 le CONC/CONT), `.fff.json` (opsional kriptuime), CSV (manusha, familiji), HTML raporto vash printuime, SVG, PNG.
- Tagurya GEDCOM: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN le DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; o aver ashel sar si.
- E fileuri le problemenca importuin pen sar shaj but, le raporto le greshalengo thaj avertismentongo.

## Tekniko

Jekh file `index.html`, bi ekstere bibliotekji, kerela buti offline katar `file://`. Phari CSP (`default-src 'none'`, skripto le hash SHA-256, bi `unsafe-eval`, bi inline handlerya); `style-src 'unsafe-inline'` trebuil vash e inline stilya le SVG diagramengere, thaj `img-src`/`worker-src` le `data:`/`blob:` vash e fotografiji thaj o export PNG. O parsing GEDCOM, o indeksipen, e kontrolurya thaj e duplikatse kerel pen ande kotora vrameske (bi te phandel o interfaco); i lista le manushengiri si virtualizuime (testuime le 10.000 manushenca). O kalkulatoro le neamosko arakhel e maj paše khetane phure, kerel o grado (civilno = suma le pasosko, kanonikano = maksimum) thaj lel e tabele le rumunikane termenengere, le afinitatea, nashe/kirvya thaj o maj cinoro drom sar rezerva.

Testurya: `node tests/test.mjs` (Playwright/Chromium, ret phandli): startipen/CSP, GEDCOM round-trip pe chachikane fileuri (diakritiki, CONC/CONT, pashale datsa, nanashle tagurya, jekh file le problemenca), datsa, neamo, konsistentsa/duplikatse/jekhetanipe, maskipen le dzhide manushengo, kriptipen, 10.000 manusha, diagrami/tastatura/export, axe, orizontalo overflow, temi.

## Trite

Na xasnarel pes kodo katar trite.

## Prevedipena

O interfaco si ande ro, en, fr, it, es, pt, hu, de. E prevedipena fr/it/es/pt/hu/de si kerde le mashinaha thaj na si kontrolime katar manusha so vorbin le chhib sar dej-chhib.

## Licentsa

MIT — dikh o file `LICENSE` ando koren le repozitorioski.

## Istoria

- 2.0.0 — 2026-10-26: tab Story (rakhaipen, drom, plano katar koordinati dine katar o xasnaritor) thaj kontrolo/lacharipen GEDCOM.
- 1.0.0 — 2026-10-14: i angli versia.
