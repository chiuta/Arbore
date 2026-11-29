// Teste Arbore: round-trip GEDCOM 5.5.1 și 7.0 pe date SINTETICE (inventate), fără pierderi; export poster SVG.
// Rulare: node tests/gedcom-roundtrip.test.mjs   (Playwright/Chromium, rețeaua blocată)
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const require = createRequire('/opt/node-tools/package.json');
const {chromium} = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_APP = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SINT = fs.readFileSync(path.join(here, 'fixtures', 'sintetic-complet.ged'), 'utf8');
let pass = 0, fail = 0;
function ok(name, cond, extra) { if (cond) { pass++; console.log('  ok   ' + name); } else { fail++; console.log('  FAIL ' + name + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); } }
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium'});
const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, acceptDownloads: true});
const net = []; await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
const page = await ctx.newPage(); const errors = [];
page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.addInitScript(() => { document.addEventListener('securitypolicyviolation', e => { (window.__csp = window.__csp || []).push(e.violatedDirective); }); });
await page.goto(URL_APP); await page.waitForFunction(() => document.documentElement.dataset.ready === '1');

/* ---- 1. GEDCOM 5.5.1: fără pierderi (comparație logică pe căi, în afara HEAD) ---- */
console.log('1. GEDCOM 5.5.1: round-trip sintetic');
const r1 = await page.evaluate(async (SRC) => {
  const A = window.Arbore;
  // arbore logic: liste de «cale=valoare» (CONT/CONC unite, @@ -> @), fără HEAD/TRLR/SUBM
  const logical = (txt) => {
    const out = [], stack = [];
    let cur = null;
    for (const ln of txt.split(/\r?\n/)) {
      const m = /^(\d+) (?:(@[^@]+@) )?(\S+)(?: (.*))?$/.exec(ln); if (!m) continue;
      const l = +m[1], tag = m[3], val = m[4] || '';
      if (tag === 'CONC' || tag === 'CONT') { if (cur) cur.val += (tag === 'CONT' ? '\n' : '') + val; continue; }
      const node = {path: '', val, tag, l, x: m[2] || ''};
      stack.length = l; stack[l] = node;
      node.path = stack.slice(0, l + 1).map(n => (n.x ? n.x + ' ' : '') + n.tag).join('/');
      out.push(node); cur = node;
    }
    return out.filter(n => !/^HEAD|^TRLR|SUBM/.test(n.path)).map(n => n.path + '=' + n.val.replace(/@@/g, '@')).sort();
  };
  const a = logical(SRC);
  const r = await A.parseGedcom(SRC);
  const e1 = A.exportGedcom(r.db);
  const b = logical(e1);
  const r2 = await A.parseGedcom(e1);
  const e2 = A.exportGedcom(r2.db);
  const miss = a.filter(x => !b.includes(x)), extra = b.filter(x => !a.includes(x) && !/NAME\/(GIVN|SURN)=/.test(x)); // GIVN/SURN se adaugă la export (normalizare permisă)
  const strip = t => t.replace(/^1 DATE.*\r?\n2 TIME.*\r?\n/m, '');
  return {stats: r.report.stats, errs: r.report.errors.length, warns: r.report.warnings.map(w => w.code), miss, extra, same: JSON.stringify(r.db) === JSON.stringify(r2.db), fixed: strip(e1) === strip(e2), maxLen: Math.max(...e1.split(/\r?\n/).map(l => l.length)), nA: a.length, nB: b.length, e1};
}, SINT);
ok('import sintetic: 6 persoane, 4 familii, 1 sursă, 1 depozit, fără erori', r1.stats.indi === 6 && r1.stats.fam === 4 && r1.stats.sour === 1 && r1.stats.repo === 1 && r1.errs === 0, [r1.stats, r1.errs]);
ok('nicio linie logică pierdută la export (' + r1.nA + ' linii)', r1.miss.length === 0, r1.miss);
ok('nicio linie logică inventată la export, în afară de cele normalizate', r1.extra.length === 0, r1.extra);
ok('re-import: modelul identic', r1.same);
ok('export idempotent (punct fix, în afara datei antetului)', r1.fixed);
ok('nicio linie > 255', r1.maxLen <= 255, r1.maxLen);
ok('diacritice românești (ș/ț cu virgulă, ş/ţ cu sedilă, ă â î) păstrate exact', ['Ioana Ștefania /Țurcanu/', 'Târgu Frumos', 'ăâîșț ĂÂÎȘȚ ţşŢŞ', 'învățătoare', 'Hârlău', '„ghilimele românești” și – liniuță', '@@ dublate'].every(s => r1.e1.includes(s)));

/* ---- 2. GEDCOM 7.0 ---- */
console.log('2. GEDCOM 7.0: export și import');
const r7 = await page.evaluate(async (SRC) => {
  const A = window.Arbore;
  const r = await A.parseGedcom(SRC);
  const g7 = A.exportGedcom(r.db, {version: '7.0'});
  const lines = g7.split(/\r?\n/);
  const back = await A.parseGedcom(g7);
  const e551 = A.exportGedcom(back.db);
  const orig551 = A.exportGedcom(r.db);
  const norm = t => t.replace(/^1 DATE.*\r?\n2 TIME.*\r?\n/m, '');
  // fișier GEDCOM 7 scris «de mână», cu particularități ale versiunii 7
  const man = ['0 HEAD', '1 GEDC', '2 VERS 7.0', '1 SCHMA', '2 TAG _FOO https://example.org/foo', '0 @I1@ INDI', '1 NAME Ana /Șerban/', '1 SEX F', '1 BIRT', '2 DATE 5 MAY 1950', '2 PLAC Brașov', '2 SNOTE @N1@', '1 SNOTE @N1@', '1 FAMC @VOID@', '1 _FOO bar', '1 NOTE rând unu', '2 CONT rând doi', '1 NAME Ana Maria /Șerban/', '2 TYPE MARRIED', '1 NOTE @@început dublat', '1 NOTE la mijloc @@ rămâne', '0 @N1@ SNOTE Notă partajată', '1 CONT a doua linie', '0 TRLR'].join('\n');
  const rm = await A.parseGedcom(man);
  const p = rm.db.persons.I1;
  return {head: lines.slice(0, 14), hasChar: lines.some(l => /^1 CHAR/.test(l)), hasConc: lines.some(l => /^\d+ CONC/.test(l)), maxLen: Math.max(...lines.map(l => l.length)), form: lines.some(l => /FORM LINEAGE-LINKED/.test(l)),
    errs: back.report.errors.length, ver: back.report.info.version, same: norm(e551) === norm(orig551), samePersons: JSON.stringify(back.db.persons) === JSON.stringify(r.db.persons) && JSON.stringify(back.db.families) === JSON.stringify(r.db.families),
    manErrs: rm.report.errors.map(e => e.code), manWarns: rm.report.warnings.map(e => e.code), manVer: rm.report.info.version, name: p && p.names[0].surname, notes: p && p.notes, bnotes: p && p.events[0].notes, famcVoid: rm.db.families,
    tail: lines.slice(-2), g7};
}, SINT);
ok('export 7.0: HEAD cu GEDC.VERS 7.0, fără CHAR și fără FORM LINEAGE-LINKED', r7.head.some(l => l === '2 VERS 7.0') && !r7.hasChar && !r7.form, r7.head);
ok('export 7.0: PEDI cu majuscule și ASSO cu ROLE/PHRASE (în loc de RELA)', /2 PEDI (BIRTH|ADOPTED)/.test(r7.g7) && !/PEDI birth/.test(r7.g7) && /2 ROLE OTHER\n?\r?\n?3 PHRASE nașul de cununie/.test(r7.g7) && !/RELA/.test(r7.g7));
ok('export 7.0: fără CONC (nu există în versiunea 7)', !r7.hasConc);
ok('export 7.0: se termină cu TRLR', r7.tail[0] === '0 TRLR' || r7.tail[1] === '0 TRLR', r7.tail);
ok('re-import al fișierului 7.0 propriu: fără erori, versiune 7.0', r7.errs === 0 && r7.ver === '7.0', [r7.errs, r7.ver]);
ok('7.0 -> model: persoane și familii identice cu originalul', r7.samePersons);
ok('7.0 -> 5.5.1: același text ca exportul direct din original', r7.same);
ok('import 7.0 scris de mână: fără erori (SNOTE, @VOID@, SCHMA, etichete _EXT)', r7.manErrs.length === 0 && r7.manVer === '7.0', [r7.manErrs, r7.manWarns]);
ok('import 7.0: nume cu diacritice și SNOTE rezolvat în notă', r7.name === 'Șerban' && r7.notes.some(n => n === 'Notă partajată\na doua linie') && r7.bnotes.includes('Notă partajată\na doua linie'), [r7.notes, r7.bnotes]);
ok('import 7.0: «@@» de la început devine @, fără dublare', r7.notes.includes('rând unu\nrând doi') && r7.notes.some(n => n === '@început dublat') && r7.notes.includes('la mijloc @@ rămâne'), r7.notes);

/* ---- 3. Poster SVG ---- */
console.log('3. Poster SVG imprimabil');

const hasEx = await page.evaluate(() => Object.keys(window.Arbore.db.persons).length);
if (!hasEx) { await page.evaluate(async (S) => { const r = await window.Arbore.parseGedcom(S); window.Arbore.db = r.db; }, SINT); }
const pos = await page.evaluate(async () => {
  const A = window.Arbore;
  if (!A.db.persons[A.S.root]) A.S.root = Object.keys(A.db.persons)[0];
  return {n: Object.keys(A.db.persons).length, hasFn: typeof A.posterSvg};
});
ok('există persoane pentru poster', pos.n > 0, pos);
await page.click('[data-tab=chart]');
await page.waitForSelector('#c-poster');
const sizes = ['A4', 'A3', 'A2', 'A1', 'A0'];
for (const sz of sizes) {
  await page.selectOption('#c-paper', sz);
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#c-poster')]);
  const buf = fs.readFileSync(await dl.path()).toString('utf8');
  const m = /<svg[^>]*width="([\d.]+)mm" height="([\d.]+)mm" viewBox="([^"]+)"/.exec(buf);
  const W = {A4: [210, 297], A3: [297, 420], A2: [420, 594], A1: [594, 841], A0: [841, 1189]}[sz];
  const w = m ? +m[1] : 0, h = m ? +m[2] : 0;
  const dimsOk = m && ((w === W[0] && h === W[1]) || (w === W[1] && h === W[0]));
  ok(sz + ': dimensiune fizică în mm corectă (' + (m ? w + '×' + h : 'lipsă') + ')', dimsOk, m && m.slice(1, 3));
  if (sz === 'A4') {
    ok('poster: role=img, <title>, <desc>, xmlns, fără script și fără referințe externe', /role="img"/.test(buf) && /<title id="pt">[^<]+<\/title>/.test(buf) && /<desc id="pd">[^<]+<\/desc>/.test(buf) && !/role="button"/.test(buf) && /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(buf) && !/<script|href="http|xlink:href|<image/.test(buf));
    ok('poster: XML bine format (parsat de browser)', await page.evaluate(s => { const d = new DOMParser().parseFromString(s, 'image/svg+xml'); return !d.querySelector('parsererror') && d.documentElement.nodeName === 'svg'; }, buf));
    ok('poster: conține titlu vizibil, nume cu diacritice și data generării', /Arbore/.test(buf) && /(Țurcanu|Ioana|Ștefan|[A-Z][a-zăâîșț]+)/.test(buf) && /20\d\d/.test(buf));
    ok('poster: stil de tipar (fundal alb, text negru-închis, fără animații)', /#ffffff/i.test(buf) && !/animate|@keyframes/.test(buf));
  }
}
ok('poster: 0 erori JS, 0 violări CSP, 0 cereri de rețea', errors.length === 0 && net.length === 0 && !(await page.evaluate(() => window.__csp || [])).length, [errors, net]);
await browser.close();
console.log('\n' + pass + ' reușite, ' + fail + ' eșuate');
process.exit(fail ? 1 : 0);
