# Arbore — genealogia localis

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retiaculo:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore est programma genealogicum quod totum in navigatro (browser) currit: personae (plura nomina, nomina virginea, tempora incompleta, loca, officia, eventa propria, notae, fontes, tesserae, parvae imagines), familiae (consortes, genus coniunctionis, liberi naturales/adoptati/privigni, nuptiae et divortium), importatio/exportatio GEDCOM 5.5.1, diagrammata SVG (maiores per 3–7 generationes, posteri, horologium harenarium, flabellum), tabula personalis, linea temporis, index locorum, calculator cognationis terminologia Romanica utens, et probationes qualitatis datorum (duplicata, repugnantiae, coniunctio cum facultate revocandi).

![screenshot](screenshot.en.png)

**Applicatio viva:** https://chiuta.github.io/apps/Arbore/

## Quomodo utaris

1. Preme **Load example** (familia ficta) vel **Data and export → Import** pro plica `.ged` / `.fff.json`; vel adde personas per **+ Person**.
2. **People**: quaestio (nomen, annus, locus, tessera), colatoria, tabula personalis cum eventis, parentibus, fratribus, coniunctionibus et liberis.
3. **Charts**: elige personam fundamentalem, genus et numerum generationum. Sagittae = inter personas movere, Enter = recentrare, Shift+Enter = tabula personalis, `+`/`-`/`0` = amplificare/aptare; mus (tractio, rotula) et tactus (tractio, contractio digitorum). Exportatio in SVG/PNG, impressio (etiam per plures paginas in scala 1:1).
4. **Kinship**: elige duas personas; eventus praebet terminum Romanicum, gradum canonicum et civilem, et viam explicatam.
5. **Data quality**: probationes fac, personam ex relatione aperi, duplicata quaere et coniunge cum **Undo** praesto.
6. **Data and export**: cryptatio optionalis per tesseram, optiones secreti in exportatione, GEDCOM, JSON, CSV, relatio imprimenda, **Delete everything**.

## Importatio ex FamilySearch / MyHeritage, PDF et documentis

- Arbore nulli officio interretiali coniungitur: importatio nonnisi ex plica GEDCOM (.ged) quam ipse deponis fit.
- MyHeritage: secundum ductum tertiae partis (Filae), in situ aperi “Family tree” › “Manage trees”, elige “Export to GEDCOM” et preme “Begin the export”; nomina indicum tempore vel pro lingua situs variare possunt.
- FamilySearch: pagina FamilySearch Innovate (familysearch.org/innovate/export) declarat exportationem GEDCOM directam non iam sustineri; deponis per applicationes arborum familiarium sociales, deinde plicam .ged inde natam hic importas. Rationes mutantur: gradus currentes in situ inspice.
- Forma GEDCOM inter officia et programmata differt. Importatio cum vera exportatione ex FamilySearch vel MyHeritage non est probata, itaque compatibilitas non spondetur; probationes plicis GEDCOM a nobis ipsis scriptis utuntur. Post importationem relationem importationis et “Data quality” inspice; pro viventibus occultationem in exportatione adhibe.
- PDF: preme “Print” et in fenestra impressionis navigatri “Save as PDF” tamquam destinationem elige. Applicatio generatorem PDF proprium non habet (manet plica una sine dependentiis).
- Documenta adnexa (PDF, imagines, textus) in IndexedDB navigatri servantur, cum limitibus: 3 MB per plicam, 10 per personam, 60 MB in summa. Non cryptantur (ne tum quidem cum arbor cryptatur), pars GEDCOM non sunt neque in tabulario JSON includuntur: seorsum depone. Imagines parvae manent, intra arborem; lineae OBJE in GEDCOM in circuitu reditus servantur.

## Quae NON facit, et limites

- Non synchronizat inter machinas nec exemplar in nube habet: periodice exporta.
- Data in navigatro vivunt (localStorage, cum IndexedDB tamquam subsidio); purgatio datorum situs vel modus privatus ea delere potest.
- GEDCOM 5.5.1 UTF-8 pro usu cotidiano; ANSEL/ANSI minime tantum, cum admonitione. GEDCOM 7 et ZIP/GEDZIP non sustinentur. Tesserae ignotae in circuitu reditus servantur sed non emendari possunt.
- Calendaria non Gregoriana ut textus servantur et in probationibus approximate tractantur.
- Termini cognationis Romanice tantum sunt (interfacies translata est, terminologia non); casus perplexissimi (nuptiae iteratae inter cognatos) descriptionem approximatam vel viam brevissimam accipiunt. Hoc consilium iuridicum vel religiosum non est.
- Duplicata suggestiones sunt; ante coniunctionem inspice.
- Mappa non est (loca tantum index sunt, sine geocodificatione).
- Imagines optionales sunt, ad summum 400 px redimensae et ut `data:` in arbore servantur; multae imagines magnam partem quotae navigatri occupant.
- Tessera cryptationis non servatur: **tessera amissa = data amissa**.

## Secretum

Data familiae sensibilia sunt. Applicatio localiter currit et nihil mittit: servitorem, rationes, analyticam, petitiones retiaculi non habet (CSP cum `connect-src 'none'`), et vexillum in summo hoc dicit. Arbor in navigatro tuo tantum servatur, optione cryptata per AES-GCM 256 clave per PBKDF2-SHA256 derivata (310 000 iterationes, sal et IV fortuiti). Exportationes (GEDCOM, JSON, CSV, relatio) viventes defaltu occultant (vel omnino removent; optione etiam eos qui in ultimis N annis nati sunt); exportatio non occultata confirmationem expressam requirit. Persona vivens habetur si mortis testimonium non habet neque ante plus quam 110 annos nata est, nisi manu notatur.

## Formae sustentae

- Importatio: GEDCOM 5.5.1 (`.ged`, UTF-8 cum BOM vel sine; ANSI/ANSEL minimum), `.fff.json` (etiam cryptatum).
- Exportatio: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, lineae ≤ 255 cum CONC/CONT), `.fff.json` (optione cryptatum), CSV (personae, familiae), relatio HTML imprimenda, SVG, PNG.
- Tesserae GEDCOM: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN cum DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; reliqua ut sunt servantur.
- Plicae cum vitiis quantum fieri potest importantur, cum relatione errorum et admonitionum.

## Technica

Una plica `index.html`, sine bibliothecis externis, sine retiaculo ex `file://` operatur. CSP stricta (`default-src 'none'`, scriptum cum hash SHA-256, sine `unsafe-eval`, sine tractatoribus in linea); `style-src 'unsafe-inline'` necessarium est propter stilos in linea diagrammatum SVG, et `img-src`/`worker-src` cum `data:`/`blob:` pro imaginibus et exportatione PNG. Parsatio GEDCOM, indexatio, probationes et duplicata per frusta temporis currunt (sine interfacie impedienda); index personarum virtualizatur (cum 10 000 personis probatus). Calculator cognationis proximos maiores communes invenit, gradum deducit (civilis = summa graduum, canonicus = maximus) et tabulas terminorum Romanicorum adhibet, cum adfinitate, patrinis/filiolis et via brevissima tamquam subsidio.

Probationes: `node tests/test.mjs` (Playwright/Chromium, retiaculo obstructo): initium/CSP, circuitus reditus GEDCOM in plicis realibus (diacritica, CONC/CONT, tempora approximata, tesserae ignotae, plica problematica), tempora, cognatio, constantia/duplicata/coniunctio, occultatio viventium, cryptatio, 10 000 personae, diagrammata/tabula clavium/exportatio, axe, redundantia horizontalis, themata.

## Tertiae partes

Nullum codicem tertiae partis adhibet.

## Translationes

Interfacies praesto est in ro, en, fr, it, es, pt, hu, de. Translationes fr/it/es/pt/hu/de machinales sunt et a locutoribus nativis non sunt probatae.

## Licentia

MIT — vide plicam `LICENSE` in radice repositorii.

## Historia

- 2.0.0 — 2026-10-26: tabula Story (narratio, iter, consilium ex coordinatis ab usore inscriptis) et probatio/reparatio GEDCOM.
- 1.0.0 — 2026-10-14: prima versio.
