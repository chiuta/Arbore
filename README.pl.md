# Arbore — lokalna genealogia

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Arbore to program genealogiczny działający w całości w przeglądarce: osoby (wiele imion i nazwisk, nazwiska panieńskie, niepełne daty, miejsca, zawody, własne wydarzenia, notatki, źródła, tagi, małe zdjęcia), rodziny (partnerzy, rodzaj związku, dzieci biologiczne/adoptowane/przysposobione przez partnera, małżeństwo i rozwód), import/eksport GEDCOM 5.5.1, wykresy SVG (przodkowie w 3–7 pokoleniach, potomkowie, klepsydra, wachlarz), karta osobowa, oś czasu, lista miejsc, kalkulator pokrewieństwa z terminologią rumuńską oraz kontrole jakości danych (duplikaty, niespójności, scalanie z możliwością cofnięcia).

![zrzut ekranu](screenshot.en.png)

**Aplikacja online:** https://chiuta.github.io/apps/Arbore/

## Jak korzystać

1. Naciśnij **Load example** (fikcyjna rodzina) lub **Data and export → Import** dla pliku `.ged` / `.fff.json`; albo dodaj osoby przyciskiem **+ Person**.
2. **Osoby**: wyszukiwanie (imię i nazwisko, rok, miejsce, tag), filtry, karta osobowa z wydarzeniami, rodzicami, rodzeństwem, związkami i dziećmi.
3. **Wykresy**: wybierz osobę bazową, typ i liczbę pokoleń. Strzałki = przechodzenie między osobami, Enter = wyśrodkowanie, Shift+Enter = karta osobowa, `+`/`-`/`0` = powiększenie/dopasowanie; mysz (przeciąganie, kółko) i dotyk (przesuwanie, szczypanie). Eksport do SVG/PNG, drukowanie (także na kilku stronach w skali 1:1).
4. **Pokrewieństwo**: wybierz dwie osoby; wynik podaje rumuński termin, stopień kanoniczny i cywilny oraz objaśnioną ścieżkę.
5. **Jakość danych**: uruchom kontrole, otwórz osobę z raportu, wyszukaj duplikaty i scal je z dostępną opcją **Undo**.
6. **Dane i eksport**: opcjonalne szyfrowanie hasłem, opcje prywatności przy eksporcie, GEDCOM, JSON, CSV, raport do wydruku, **Delete everything**.

## Import z FamilySearch / MyHeritage, PDF i dokumenty

- Arbore nie łączy się z żadną usługą online: import działa tylko z pliku GEDCOM (.ged), który pobierasz samodzielnie.
- MyHeritage: według przewodnika strony trzeciej (Filae), na stronie otwórz „Family tree” › „Manage trees”, wybierz „Export to GEDCOM” i kliknij „Begin the export”; nazwy menu mogą się zmieniać w czasie lub zależnie od języka strony.
- FamilySearch: strona FamilySearch Innovate (familysearch.org/innovate/export) podaje, że bezpośredni eksport GEDCOM nie jest już obsługiwany; pobiera się go przez partnerskie aplikacje do drzew genealogicznych, a następnie importuje tutaj otrzymany plik .ged. Procedury się zmieniają: sprawdź aktualne kroki na stronie.
- Format GEDCOM różni się między usługami i programami. Import nie został przetestowany z prawdziwym eksportem z FamilySearch ani MyHeritage, więc zgodność nie jest gwarantowana; testy używają plików GEDCOM napisanych przez nas samych. Po imporcie sprawdź raport importu i „Data quality”; dla osób żyjących użyj maskowania przy eksporcie.
- PDF: naciśnij „Print” i w oknie drukowania przeglądarki wybierz jako cel „Save as PDF”. Aplikacja nie ma własnego generatora PDF (pozostaje pojedynczym plikiem bez zależności).
- Załączone dokumenty (PDF, obrazy, tekst) są przechowywane w IndexedDB przeglądarki, z ograniczeniami: 3 MB na plik, 10 na osobę, łącznie 60 MB. Nie są szyfrowane (nawet gdy drzewo jest), nie wchodzą w skład GEDCOM i nie są uwzględniane w kopii zapasowej JSON: pobierz je osobno. Zdjęcia pozostają małe, wewnątrz drzewa; wiersze OBJE w GEDCOM są zachowywane przy round-trip.

## Czego NIE robi, i ograniczenia

- Nie synchronizuje między urządzeniami i nie ma kopii w chmurze: eksportuj okresowo.
- Dane znajdują się w przeglądarce (localStorage, z IndexedDB jako rozwiązaniem zapasowym); wyczyszczenie danych witryny lub tryb prywatny mogą je usunąć.
- GEDCOM 5.5.1 UTF-8 do codziennego użytku; ANSEL/ANSI tylko minimalnie, z ostrzeżeniem. GEDCOM 7 i ZIP/GEDZIP nie są obsługiwane. Nieznane tagi są zachowywane przy round-trip, ale nie można ich edytować.
- Kalendarze niegregoriańskie są przechowywane jako tekst i w kontrolach traktowane w przybliżeniu.
- Terminy pokrewieństwa są wyłącznie po rumuńsku (interfejs jest przetłumaczony, terminologia nie); bardzo złożone przypadki (powtarzające się małżeństwa między krewnymi) otrzymują przybliżony opis lub najkrótszą ścieżkę. To nie jest porada prawna ani religijna.
- Duplikaty są sugestiami; sprawdź przed scaleniem.
- Nie ma mapy (miejsca to tylko lista, bez geokodowania).
- Zdjęcia są opcjonalne, zmniejszane do co najwyżej 400 px i zapisywane jako `data:` w drzewie; wiele zdjęć zajmuje dużą część limitu przeglądarki.
- Hasło szyfrowania nie jest zapisywane: **utracone hasło = utracone dane**.

## Prywatność

Dane rodzinne są wrażliwe. Aplikacja działa lokalnie i niczego nie wysyła: nie ma serwera, kont, analityki ani żądań sieciowych (CSP z `connect-src 'none'`), a baner na górze o tym informuje. Drzewo jest zapisywane tylko w Twojej przeglądarce, opcjonalnie szyfrowane algorytmem AES-GCM 256 kluczem wyprowadzonym przez PBKDF2-SHA256 (310 000 iteracji, losowa sól i IV). Eksporty (GEDCOM, JSON, CSV, raport) domyślnie maskują osoby żyjące (lub całkowicie je usuwają; opcjonalnie także urodzone w ostatnich N latach); eksport bez maskowania wymaga wyraźnego potwierdzenia. Osobę uznaje się za żyjącą, jeśli nie ma zapisu o śmierci i nie urodziła się ponad 110 lat temu, chyba że oznaczono ją ręcznie.

## Obsługiwane formaty

- Import: GEDCOM 5.5.1 (`.ged`, UTF-8 z BOM lub bez; minimalnie ANSI/ANSEL), `.fff.json` (w tym zaszyfrowany).
- Eksport: GEDCOM 5.5.1 UTF-8 (`CHAR UTF-8`, wiersze ≤ 255 z CONC/CONT), `.fff.json` (opcjonalnie zaszyfrowany), CSV (osoby, rodziny), raport HTML do wydruku, SVG, PNG.
- Tagi GEDCOM: INDI, FAM, NAME (GIVN/SURN/NPFX/NSFX/NICK), SEX, BIRT/DEAT/BURI/CHR/MARR/DIV/OCCU/RESI/EVEN z DATE/PLAC/NOTE/SOUR, HUSB/WIFE/CHIL/FAMC/FAMS, SOUR/REPO, OBJE, ASSO; reszta jest zachowywana bez zmian.
- Pliki z problemami są importowane w możliwie największym zakresie, wraz z raportem błędów i ostrzeżeń.

## Informacje techniczne

Jeden plik `index.html`, bez zewnętrznych bibliotek, działa offline z `file://`. Ścisłe CSP (`default-src 'none'`, skrypt z haszem SHA-256, bez `unsafe-eval`, bez wbudowanych procedur obsługi zdarzeń); `style-src 'unsafe-inline'` jest potrzebne dla wbudowanych stylów wykresów SVG, a `img-src`/`worker-src` z `data:`/`blob:` dla zdjęć i eksportu PNG. Parsowanie GEDCOM, indeksowanie, kontrole i duplikaty działają w kwantach czasu (bez blokowania interfejsu); lista osób jest wirtualizowana (testowano z 10 000 osób). Kalkulator pokrewieństwa znajduje najbliższych wspólnych przodków, wyznacza stopień (cywilny = suma kroków, kanoniczny = maksimum) i stosuje tabele rumuńskich terminów, z powinowactwem, rodzicami chrzestnymi/chrześniakami i najkrótszą ścieżką jako rozwiązaniem zapasowym.

Testy: `node tests/test.mjs` (Playwright/Chromium, sieć zablokowana): uruchomienie/CSP, round-trip GEDCOM na realistycznych plikach (znaki diakrytyczne, CONC/CONT, daty przybliżone, nieznane tagi, plik z problemami), daty, pokrewieństwo, spójność/duplikaty/scalanie, maskowanie osób żyjących, szyfrowanie, 10 000 osób, wykresy/klawiatura/eksport, axe, przepełnienie poziome, motywy.

## Strony trzecie

Nie jest używany żaden kod stron trzecich.

## Tłumaczenia

Interfejs jest dostępny w ro, en, fr, it, es, pt, hu, de. Tłumaczenia fr/it/es/pt/hu/de są maszynowe i nie zostały sprawdzone przez rodzimych użytkowników języka.

## Licencja

MIT — zobacz plik `LICENSE` w katalogu głównym repozytorium.

## Historia

- 2.0.0 — 2026-10-26: zakładka Historia (narracja, trasa, plan ze współrzędnych wprowadzonych przez użytkownika) oraz kontrola/naprawa GEDCOM.
- 1.0.0 — 2026-10-14: pierwsza wersja.
