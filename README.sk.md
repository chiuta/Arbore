# Arbore — lokálna genealógia

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore je genealogický program, ktorý beží celý v prehliadači: osoby (viac mien, rodné priezviská, neúplné dátumy, miesta, povolania, vlastné udalosti, poznámky, zdroje, štítky, malé fotografie), rodiny (partneri, druh zväzku, biologické/adoptované/nevlastné deti, manželstvo a rozvod), import/export GEDCOM 5.5.1, SVG diagramy (predkovia v 3–7 generáciách, potomkovia, presýpacie hodiny, vejár), osobná karta, časová os, zoznam miest, kalkulačka príbuzenstva s rumunskou terminológiou a kontroly kvality údajov (duplicity, nezrovnalosti, zlučovanie s možnosťou vrátenia).

![snímka obrazovky](screenshot.en.png)

**Aplikácia online:** https://chiuta.github.io/apps/Arbore/

## Ako ju používať

1. Stlačte **Load example** (fiktívna rodina) alebo **Data and export → Import** pre súbor `.ged` / `.fff.json`; alebo pridajte osoby cez **+ Person**.
2. **Ľudia**: vyhľadávanie (meno, rok, miesto, štítok), filtre, osobná karta s udalosťami, rodičmi, súrodencami, zväzkami a deťmi.
3. **Diagramy**: zvoľte základnú osobu, typ a počet generácií. Šípky = presun medzi osobami, Enter = vycentrovať, Shift+Enter = karta, `+`/`-`/`0` = priblíženie/prispôsobenie; myš (ťahanie, koliesko) a dotyk (posun, štipnutie). Export do SVG/PNG, tlač (aj na viac strán v mierke 1:1).
4. **Príbuzenstvo**: zvoľte dve osoby; výsledok udáva rumunský termín, kanonický a občiansky stupeň a vysvetlenú cestu.
5. **Kvalita údajov**: spustite kontroly, otvorte osobu zo správy, hľadajte duplicity a zlučujte ich s možnosťou **Undo**.
6. **Údaje a export**: voliteľné šifrovanie heslom, možnosti súkromia pri exporte, GEDCOM, JSON, CSV, tlačiteľná správa, **Delete everything**.

## Import z FamilySearch / MyHeritage, PDF a dokumenty

- Arbore sa nepripája k žiadnej online službe: import funguje len zo súboru GEDCOM (.ged), ktorý si stiahnete sami.
- MyHeritage: podľa príručky tretej strany (Filae) na stránke otvorte „Family tree“ › „Manage trees“, zvoľte „Export to GEDCOM“ a kliknite na „Begin the export“; názvy ponúk sa môžu časom alebo podľa jazyka stránky líšiť.
- FamilySearch: stránka FamilySearch Innovate (familysearch.org/innovate/export) uvádza, že priamy export GEDCOM už nie je podporovaný; sťahujete cez partnerské aplikácie rodokmeňov a výsledný súbor .ged potom importujete sem. Postupy sa menia: aktuálne kroky si overte na stránke.
- Formát GEDCOM sa medzi službami a programami líši. Import nebol testovaný so skutočným exportom z FamilySearch ani MyHeritage, preto kompatibilita nie je zaručená; testy používajú súbory GEDCOM, ktoré sme napísali sami. Po importe skontrolujte správu o importe a „Data quality“; pri žijúcich osobách použite pri exporte maskovanie.
- PDF: stlačte „Print“ a v tlačovom okne prehliadača zvoľte ako cieľ „Save as PDF“. Aplikácia nemá vlastný generátor PDF (zostáva jedným súborom bez závislostí).
- Priložené dokumenty (PDF, obrázky, text) sa ukladajú v IndexedDB prehliadača s obmedzeniami: 3 MB na súbor, 10 na osobu, 60 MB celkom. Nie sú šifrované (ani keď je šifrovaný rodokmeň), nie sú súčasťou GEDCOM a nie sú zahrnuté v zálohe JSON: stiahnite ich osobitne. Fotografie zostávajú malé, vnútri rodokmeňa; riadky OBJE v GEDCOM sa pri spätnej konverzii (round-trip) zachovajú.

## Čo NEROBÍ, a obmedzenia

- Nesynchronizuje sa medzi zariadeniami a nemá cloudovú kópiu: exportujte pravidelne.
- Údaje sú v prehliadači (localStorage, s IndexedDB ako záložným riešením); vymazanie údajov stránky alebo súkromný režim ich môžu odstrániť.
- GEDCOM 5.5.1 UTF-8 pre bežné použitie; ANSEL/ANSI len minimálne, s upozornením. GEDCOM 7 a ZIP/GEDZIP nie sú podporované. Neznáme značky sa pri round-trip zachovajú, ale nedajú sa upravovať.
- Negregoriánske kalendáre sa uchovávajú ako text a v kontrolách sa spracúvajú približne.
- Termíny príbuzenstva sú len v rumunčine (rozhranie je preložené, terminológia nie); veľmi zložité prípady (opakované manželstvá medzi príbuznými) dostanú približný opis alebo najkratšiu cestu. Nejde o právnu ani náboženskú radu.
- Duplicity sú návrhy; pred zlúčením ich skontrolujte.
- Mapa nie je k dispozícii (miesta sú len zoznam, bez geokódovania).
- Fotografie sú voliteľné, zmenšujú sa na najviac 400 px a ukladajú sa ako `data:` v rodokmeni; veľa fotografií zaberá veľkú časť kvóty prehliadača.
- Heslo šifrovania sa neukladá: **stratené heslo = stratené údaje**.

## Súkromie

Rodinné údaje sú citlivé. Aplikácia beží lokálne a nič neodosiela: nemá server, účty, analytiku ani sieťové požiadavky (CSP s `connect-src 'none'`) a banner navrchu to uvádza. Rodokmeň sa ukladá len vo vašom prehliadači, voliteľne šifrovaný pomocou AES-GCM 256 s kľúčom odvodeným cez PBKDF2-SHA256 (310 000 iterácií, náhodná soľ a IV). Exporty (GEDCOM, JSON, CSV, správa) štandardne maskujú žijúce osoby (alebo ich úplne vynechajú; voliteľne aj osoby narodené za posledných N rokov); nemaskovaný export vyžaduje výslovné potvrdenie. Osoba sa považuje za žijúcu, ak nemá záznam o úmrtí a nenarodila sa pred viac ako 110 rokmi, ak nie je označená ručne.

## Podporované formáty

- Import: GEDCOM 5.5.1 (`.ged`, UTF-8 s BOM alebo bez; minimálne ANSI/ANSEL), `.fff.json` (vrátane šifrovaného).
- Export: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, riadky ≤ 255 s CONC/CONT), `.fff.json` (voliteľne šifrovaný), CSV (osoby, rodiny), tlačiteľná HTML správa, SVG, PNG.
- Značky GEDCOM: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN s DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; zvyšok sa zachová tak, ako je.
- Súbory s problémami sa importujú, pokiaľ je to možné, so správou o chybách a upozorneniach.

## Technické údaje

Jediný súbor `index.html`, bez externých knižníc, funguje offline z `file://`. Prísna CSP (`default-src 'none'`, skript s hashom SHA-256, bez `unsafe-eval`, bez vložených obsluhovačov); `style-src 'unsafe-inline'` je potrebný pre vložené štýly SVG diagramov a `img-src`/`worker-src` s `data:`/`blob:` pre fotografie a export PNG. Spracovanie GEDCOM, indexovanie, kontroly a duplicity bežia po časových dávkach (bez blokovania rozhrania); zoznam osôb je virtualizovaný (testované s 10 000 osobami). Kalkulačka príbuzenstva nájde najbližších spoločných predkov, odvodí stupeň (občiansky = súčet krokov, kanonický = maximum) a použije tabuľky rumunských termínov, so švagrovstvom, krstnými rodičmi/krstnými deťmi a najkratšou cestou ako záložným riešením.

Testy: `node tests/test.mjs` (Playwright/Chromium, sieť zablokovaná): spustenie/CSP, round-trip GEDCOM na realistických súboroch (diakritika, CONC/CONT, približné dátumy, neznáme značky, problémový súbor), dátumy, príbuzenstvo, konzistentnosť/duplicity/zlučovanie, maskovanie žijúcich osôb, šifrovanie, 10 000 osôb, diagramy/klávesnica/export, axe, horizontálne pretekanie, témy.

## Tretie strany

Nepoužíva sa žiadny kód tretích strán.

## Preklady

Rozhranie je k dispozícii v jazykoch ro, en, fr, it, es, pt, hu, de. Preklady fr/it/es/pt/hu/de sú strojové a rodení hovoriaci ich nekontrolovali.

## Licencia

MIT — pozri súbor `LICENSE` v koreňovom adresári repozitára.

## História

- 2.0.0 — 2026-10-26: karta Story (rozprávanie, trasa, plán zo súradníc zadaných používateľom) a kontrola/oprava GEDCOM.
- 1.0.0 — 2026-10-14: prvá verzia.
