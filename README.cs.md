# Arbore — místní genealogie

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** úplně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore je genealogický program, který běží celý v prohlížeči: osoby (více jmen, rodná jména, neúplná data, místa, povolání, vlastní události, poznámky, zdroje, štítky, malé fotografie), rodiny (partneři, typ svazku, biologické/adoptované/nevlastní děti, sňatek a rozvod), import/export GEDCOM 5.5.1, grafy SVG (předci v 3–7 generacích, potomci, přesýpací hodiny, vějíř), osobní karta, časová osa, seznam míst, kalkulačka příbuzenství s rumunskou terminologií a kontroly kvality dat (duplicity, nesrovnalosti, slučování s možností vrácení).

![snímek obrazovky](screenshot.en.png)

**Živá aplikace:** https://chiuta.github.io/apps/Arbore/

## Jak používat

1. Stiskněte **Load example** (fiktivní rodina) nebo **Data and export → Import** pro soubor `.ged` / `.fff.json`; nebo přidejte osoby pomocí **+ Person**.
2. **Osoby**: vyhledávání (jméno, rok, místo, štítek), filtry, osobní karta s událostmi, rodiči, sourozenci, svazky a dětmi.
3. **Grafy**: vyberte výchozí osobu, typ a počet generací. Šipky = pohyb mezi osobami, Enter = vycentrování, Shift+Enter = osobní karta, `+`/`-`/`0` = zvětšení/přizpůsobení; myš (tažení, kolečko) a dotyk (posun, štípnutí). Export do SVG/PNG, tisk (i na více stránek v měřítku 1:1).
4. **Příbuzenství**: vyberte dvě osoby; výsledek uvádí rumunský termín, kanonický a občanský stupeň a vysvětlenou cestu.
5. **Kvalita dat**: spusťte kontroly, otevřete osobu ze zprávy, vyhledejte duplicity a sloučte je s dostupnou funkcí **Undo**.
6. **Data a export**: volitelné šifrování heslem, možnosti soukromí při exportu, GEDCOM, JSON, CSV, tisknutelná zpráva, **Delete everything**.

## Import z FamilySearch / MyHeritage, PDF a dokumenty

- Arbore se nepřipojuje k žádné online službě: import funguje pouze ze souboru GEDCOM (.ged), který si sami stáhnete.
- MyHeritage: podle příručky třetí strany (Filae) na webu otevřete „Family tree” › „Manage trees”, zvolte „Export to GEDCOM” a klikněte na „Begin the export”; názvy nabídek se mohou v čase nebo podle jazyka webu lišit.
- FamilySearch: stránka FamilySearch Innovate (familysearch.org/innovate/export) uvádí, že přímý export GEDCOM již není podporován; stahuje se přes partnerské aplikace pro rodokmeny a výsledný soubor .ged se poté importuje zde. Postupy se mění: aktuální kroky ověřte na webu.
- Formát GEDCOM se mezi službami a programy liší. Import nebyl otestován se skutečným exportem z FamilySearch ani MyHeritage, takže kompatibilita není zaručena; testy používají soubory GEDCOM, které jsme napsali sami. Po importu zkontrolujte zprávu o importu a „Data quality”; u žijících osob použijte při exportu maskování.
- PDF: stiskněte „Print” a v tiskovém okně prohlížeče zvolte jako cíl „Save as PDF”. Aplikace nemá vlastní generátor PDF (zůstává jedním souborem bez závislostí).
- Přiložené dokumenty (PDF, obrázky, text) se ukládají do IndexedDB prohlížeče s limity: 3 MB na soubor, 10 na osobu, celkem 60 MB. Nejsou šifrovány (ani když je šifrován strom), nejsou součástí GEDCOM a nejsou zahrnuty do zálohy JSON: stáhněte je zvlášť. Fotografie zůstávají malé, uvnitř stromu; řádky OBJE v GEDCOM se při round-trip zachovávají.

## Co NEDĚLÁ, a omezení

- Nesynchronizuje mezi zařízeními a nemá kopii v cloudu: exportujte pravidelně.
- Data jsou uložena v prohlížeči (localStorage, s IndexedDB jako záložním řešením); vymazání dat webu nebo anonymní režim je mohou odstranit.
- GEDCOM 5.5.1 UTF-8 pro běžné použití; ANSEL/ANSI jen minimálně, s upozorněním. GEDCOM 7 a ZIP/GEDZIP nejsou podporovány. Neznámé značky se při round-trip zachovají, ale nelze je upravovat.
- Negregoriánské kalendáře se uchovávají jako text a v kontrolách se zpracovávají přibližně.
- Příbuzenské termíny jsou pouze v rumunštině (rozhraní je přeloženo, terminologie ne); velmi složité případy (opakované sňatky mezi příbuznými) dostanou přibližný popis nebo nejkratší cestu. Nejde o právní ani náboženskou radu.
- Duplicity jsou návrhy; před sloučením je zkontrolujte.
- Mapa neexistuje (místa jsou pouze seznam, bez geokódování).
- Fotografie jsou volitelné, zmenšují se na nejvýše 400 px a ukládají se jako `data:` ve stromu; mnoho fotografií zabere velkou část kvóty prohlížeče.
- Heslo k šifrování se neukládá: **ztracené heslo = ztracená data**.

## Soukromí

Rodinná data jsou citlivá. Aplikace běží lokálně a nic neodesílá: nemá server, účty, analytiku ani síťové požadavky (CSP s `connect-src 'none'`) a banner nahoře to uvádí. Strom se ukládá pouze do vašeho prohlížeče, volitelně šifrovaný algoritmem AES-GCM 256 s klíčem odvozeným pomocí PBKDF2-SHA256 (310 000 iterací, náhodná sůl a IV). Exporty (GEDCOM, JSON, CSV, zpráva) ve výchozím nastavení maskují žijící osoby (nebo je zcela odstraní; volitelně i osoby narozené v posledních N letech); nemaskovaný export vyžaduje výslovné potvrzení. Osoba se považuje za žijící, pokud nemá záznam o úmrtí a nenarodila se před více než 110 lety, pokud není ručně označena jinak.

## Podporované formáty

- Import: GEDCOM 5.5.1 (`.ged`, UTF-8 s BOM nebo bez; minimálně ANSI/ANSEL), `.fff.json` (včetně šifrovaného).
- Export: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, řádky ≤ 255 s CONC/CONT), `.fff.json` (volitelně šifrovaný), CSV (osoby, rodiny), tisknutelná zpráva HTML, SVG, PNG.
- Značky GEDCOM: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN s DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; zbytek se uchovává beze změny.
- Soubory s problémy se importují, jak je to možné, spolu se zprávou o chybách a varováních.

## Technické informace

Jediný soubor `index.html`, bez externích knihoven, funguje offline z `file://`. Přísná CSP (`default-src 'none'`, skript s hashem SHA-256, bez `unsafe-eval`, bez inline obslužných rutin); `style-src 'unsafe-inline'` je potřeba pro inline styly grafů SVG a `img-src`/`worker-src` s `data:`/`blob:` pro fotografie a export PNG. Parsování GEDCOM, indexace, kontroly a duplicity běží po časových dávkách (bez blokování rozhraní); seznam osob je virtualizovaný (testováno s 10 000 osobami). Kalkulačka příbuzenství najde nejbližší společné předky, odvodí stupeň (občanský = součet kroků, kanonický = maximum) a použije tabulky rumunských termínů, s příbuzenstvím švagrovským, kmotry/kmotřenci a nejkratší cestou jako záložním řešením.

Testy: `node tests/test.mjs` (Playwright/Chromium, síť zablokována): spuštění/CSP, round-trip GEDCOM na realistických souborech (diakritika, CONC/CONT, přibližná data, neznámé značky, problematický soubor), data, příbuzenství, konzistence/duplicity/slučování, maskování žijících osob, šifrování, 10 000 osob, grafy/klávesnice/export, axe, horizontální přetečení, motivy.

## Třetí strany

Nepoužívá se žádný kód třetích stran.

## Překlady

Rozhraní je k dispozici v ro, en, fr, it, es, pt, hu, de. Překlady fr/it/es/pt/hu/de jsou strojové a nebyly zkontrolovány rodilými mluvčími.

## Licence

MIT — viz soubor `LICENSE` v kořenovém adresáři repozitáře.

## Historie

- 2.0.0 — 2026-10-26: karta Příběh (vyprávění, trasa, plán ze souřadnic zadaných uživatelem) a kontrola/oprava GEDCOM.
- 1.0.0 — 2026-10-14: první verze.
