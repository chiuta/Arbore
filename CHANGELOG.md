# Changelog — Arbore

Format: SemVer MAJOR.MINOR.PATCH. Date: AAAA-LL-ZZ.

## 2.3.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- fff-kit 1.8.3 (sursa din hub, reinjectată): modulul bundle — copiile de siguranță salvate sub un slug cu majuscule (18–23 decembrie 2026) sunt recunoscute și aduse la slugul curent, fără suprascriere; modulul history — istoricul (instantaneele) salvat sub un slug cu majuscule (18–23 decembrie 2026) e copiat în baza curentă, fără suprascriere.
- Teste: scriptul JSON-LD (`application/ld+json`) nu se execută, deci nu mai cere hash CSP în verificarea independentă.

## 2.2.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.2.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.2.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.1.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.0 — 2026-10-27

- **Documente atașate la persoane** (PDF, imagini JPEG/PNG/GIF/WebP, text simplu .txt). Secțiune nouă „Documente atașate” în fișa persoanei: atașare, descărcare, eliminare, previzualizare miniatură pentru imagini. Fișierele se păstrează într-un depozit separat din IndexedDB (`fff.arbore`, versiunea 2, depozitul `docs`); în arbore rămân doar metadate (id, nume, tip, mărime, dată), deci tipărirea, GEDCOM-ul și memoria arborelui nu cresc.
- **Limite clare:** 3 MB pe fișier, 10 pe persoană, 60 MB în total, plus verificarea spațiului liber raportat de browser (`navigator.storage.estimate`) și tratarea `QuotaExceededError`. Tipul se determină după conținut (semnături PDF/JPEG/PNG/GIF/WebP; text doar pentru `.txt` valid UTF-8 fără octeți nuli), nu după extensie sau tipul declarat.
- **Ce NU se întâmplă (documentat în aplicație și README):** documentele nu sunt criptate (nici când arborele este criptat; aplicația afișează un avertisment), nu intră în GEDCOM, nu sunt incluse în copia `.fff.json` (acolo rămân doar metadatele; după restaurare în alt browser apare „fișierul lipsește”) și nu sunt trimise nicăieri. Ștergerea persoanei nu șterge imediat fișierele (pentru a funcționa „Anulează”); butonul „Șterge fișierele orfane” din Date și export le elimină, iar „Șterge tot” golește și depozitul de documente. Persoanele mascate ca private la export nu poartă metadate de documente. La îmbinarea duplicatelor, documentele se unesc (în limita de 10).
- Texte noi în 8 limbi (traducerile fr, it, es, pt, hu, de sunt automate, neverificate de vorbitori nativi). Limita nr. 10 din aplicație și README rescrisă.
- Teste noi: `tests/docs.test.mjs`. PDF: neschimbat (Tipărește › Salvează ca PDF); nu s-a adăugat generator PDF propriu.

## 2.0.1 — 2026-10-27

Doar texte și documentație (fără modificări de logică, parsare sau stocare).

- **Import din FamilySearch și MyHeritage: doar prin GEDCOM.** Panou pliabil „Import din FamilySearch sau MyHeritage (prin GEDCOM)” în Date și export › Import (8 limbi) și secțiune în README. MyHeritage: pașii după un ghid terț (Filae): „Family tree” › „Manage trees” › „Export to GEDCOM” › „Begin the export”. FamilySearch: pagina FamilySearch Innovate precizează că exportul GEDCOM direct nu mai este acceptat (se folosesc aplicații partenere). **Nu am testat importul cu un export real** de la aceste servicii; compatibilitatea nu este garantată, iar testele folosesc fișiere GEDCOM scrise de noi.
- **PDF al arborelui:** indicație lângă „Tipărește” și lângă raportul tipăribil: „Tipărește” › destinație „Salvează ca PDF”. Se folosește CSS-ul de tipărire existent (inclusiv pe mai multe pagini la scara 1:1); aplicația nu are un generator PDF propriu.
- **Atașarea de documente/PDF: planificat, neimplementat.** Documentat ca limită nouă (a 10-a) în aplicație și README: stocarea documentelor în browser ar epuiza cota; nu există încă o variantă compactă. Rămân doar fotografiile mici; liniile OBJE din GEDCOM se păstrează la round-trip.
- README (8 limbi): „Stare: stabil”, „Offline: complet”. Metadate: `app.json`, `fff-info`, meta, constantele de versiune, SHA-256 canonic; hash-ul CSP al scriptului principal recalculat.
- Teste: nou `tests/help-import.test.mjs` (33 de verificări, 8 limbi); `tests/test.mjs` citește acum versiunea din `app.json`.

## 2.0.0 — 2026-10-26

Povestea unei persoane și verificarea/repararea fișierelor GEDCOM (vezi README).
