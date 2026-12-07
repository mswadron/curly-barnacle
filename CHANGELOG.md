# Changelog

All notable changes to **Torah Interactive**. Format loosely follows
[Keep a Changelog](https://keepachangelog.com/). Dates are YYYY-MM-DD.

## [Unreleased]

### Added (2026-12-07)
- Piyut in the Rishonim: 27 machzor pages now give the piyut's place in the 1331 Nuremberg Machzor (purpose, Fraenkel's opening number, page of Fraenkel's article, with a link), checked against the article. The Chanukah note now gives openings א19 and א22, not folios. New slot: Behab fasts (selicha ישראל עמך, per Fraenkel).
- Piyut in the Rishonim: the machzor pages for אודך כי אנפת (Rashi) and אין צור חלף (Tosafos) note that the 1331 Nuremberg Machzor has both in the first Shabbos Chanukah cycle (fol. 19a and 22a), as Fraenkel identifies on pp. 49-50, with a link. Same note in the Chanukah PDF.

### Added (2026-12-05)
- Piyut in the Rishonim: liturgy found for 27 more places (Sefaria: El Adon, Eleh Ezkera, the Avodah, the Rosh Hashanah yotzer, Ki Eshmera, ibn Gabirol's azharos, Machzor Vitry's Shemini Atzeres maariv; Wikisource: אחות אשר לך כספת, אימת נוראותיך, אזהרת ראשית, ישראל עמך, מלך אזור גבורה, אין כמדת בשר מדתך; hand anchors where the Rishon's wording differs). 176 entries, 141 with the piyut text.
- Piyut in the Rishonim: Kalir's Chanukah kerovah אעדיף כל שמונה added from Wikisource; it is the piyut quoted by Or Zarua II 322 and Shibbolei HaLeket (Milah 7), now shown with its text. New entries: Hagahos Maimoniyos, Chanukah 4 (text from Wikisource, not on Sefaria), and the commentary on Divrei HaYamim I 28:19 that names the Shabbos Chanukah kerovah מנשה את אפרים (text not found). Now 176 entries, 114 with the piyut text.

### Added (2026-11-24)
- Piyut in the Rishonim, second sweep: 109 more places where Rishonim beyond Rashi and Tosafos quote a piyut line (Chizkuni, Da'as Zekenim, Hadar Zekenim, Riva, Paaneach Raza, Rabbeinu Bachya, Rashbam, Ramban, Ibn Ezra, Tosafos Yeshanim, Ritva, Meiri, Rosh, Mordechai, Rabbeinu Yonah, Machzor Vitry, Kol Bo, Or Zarua, Tur, Shibbolei HaLeket, Smag, Seder Troyes and others), in three new sections; piyut text for 50 of them, 18 more Wikisource pages; Purim and Shabbos calendar slots; build carries the published entries over unchanged. Now 174 entries, 111 with the piyut text.

### Added (2026-11-17)
- The Sages of the Mishnah, review fixes: BCE years from Wikidata were one short (the query service counts 1 BCE as year 0), now corrected with their Jewish years; a century is no longer shown beside an exact year; R' Chanina ben Akiva was wrongly matched to Sefaria's Hananyah b. Akabia, match removed; the Nesiim chain says plainly what Tosafos Yom Tov does and does not name; footer lists the five sages whose generation the Jewish Encyclopedia and Sefaria give differently.
- The Sages of the Mishnah: the map is now drawn in the page (SVG from Natural Earth, no Leaflet or outside scripts) and also sits at the top of the Generations page with a Galilee zoom; sage cards show main place and years; view tabs, search and legend stay frozen under the header.
- The Sages of the Mishnah: years and places. Each profile shows the generation's span (Jewish Encyclopedia table, CE and Jewish year), Wikidata birth and death years with their precision, and places of birth, death, burial and teaching; generation bands show their span; new Map view (Leaflet, OpenStreetMap) with a filter by kind; index gains a period column. Method and the Seder Olam two-year difference stated in the footer.
- `apps/tannaim.html` (+ `.js`, `-data.js`) and tile under Mishnah: The Sages of the Mishnah. 152 sages and schools, every mention in the Mishnah (Torat Emet 357) counted and sorted by kind, MishnaBase dispute counts, Sefaria generations, teachers, students, family and summaries, Wikidata links. Views: generations, chains (Avos 1-2, the Nesiim, teacher-and-student chart), Work a Mishnah (names marked in the text, lineup by generation, ordering exercise, link into Beitzah and Shabbos), index. Same-name sages split only where the Mishnah or Tosafos Yom Tov says which one. Doc: `docs/tannaim.md`; build scripts in `dev/tannaim/`.

### Added (2026-10-22)
- `apps/sugyascout.html` - Sugya Scout: pick a daf and see every sugya on it by the canonical passage divisions, each opening quoted as written, with links to the text and to the printed daf (shas.aspx scheme). Each sugya opens into a model-built step-by-step scaffold (bring-your-own key: OpenRouter, Gemini, OpenAI, Anthropic; keys stay in the browser), the Gemara behind each step revealed on tap, and a second-model review pass that flags omissions, misstatements, and unsupported attributions. New index tile under Luach & Reference; sub-doc at `docs/sugyascout.md`.

### Removed
- Ta'amei HaMikra (trup sound lab) taken off the site until it is more ready: index tile removed, `apps/trup-real.html` moved to `dev/trup/trup-real.html`, trup line dropped from `mekoros.html`. Restore by moving the file back and re-adding the tile. (2026-10-14)

### Added
- How Old Was Dinah?: pesukim in English mode now from the Metsudah Chumash (2009); the JPS Gender-Sensitive Edition is not used. (2026-10-26)
- How Old Was Dinah?: HE / EN toggle. English mode renders the whole page in English (left to right) and shows the published English translation under each Hebrew source where one exists, verbatim, with the edition named; sources with no published translation say so. (2026-10-26)
- How Old Was Dinah?: every slider and toggle now opens with a short "why the opinions differ" box giving the reason behind each position as the sources state it. (2026-10-25)
- How Old Was Dinah?: new first slider for when Yaakov married Leah (after seven years per 29:20-21 and Seder Olam, or at the start of the service per Ralbag 29:1), Ralbag added to the birth-gap slider, Rabbeinu Bachya 34:3 (8 years 1 month) added to Dinah's age, Ralbag preset. (2026-10-22)
- How Old Was Dinah?: two more links wired into the calculation: a pause after Yehuda ("ותעמוד מלדת") slider with Seder Olam and Karnei Ohr marked, and a toggle for whether Yissachar waited for Zilpah's sons (order of the story vs Ibn Ezra 30:23 overlapping births). Karnei Ohr's 6y11m now reproduces exactly. The "links not in the calculation" section is gone. (2026-10-22)
- `apps/dinah.html` (+ `.js`, `-data.js`) and tile under Chumash: How Old Was Dinah? Sliders for each link in the chronology (birth spacing, stay before Shechem, Levi's age, Yosef's birth, Dinah's place in the order, Dinah's age), every opinion marked and quoted verbatim with a link, warning where no source holds, presets for Rashi, Seder Olam, Gur Aryeh, Ibn Ezra. Doc: `docs/dinah.md`. (2026-10-21)
- `apps/shabbos.html` (+ `.js`, `-data.js`) and tile under Mishnah: The Mishnah as Torah She-Ba'al Peh, Maseches Shabbos. 139 mishnayos, 476 boxes, 697 verbatim quote pieces checked against Sefaria. Doc: `docs/shabbos.md`. (2026-10-12)
- `apps/beitza.html` (+ `.js`, `-data.js`), new index section Mishnah & Gemara and its first tile: Beitzah as Torah She-Ba'al Peh. All 42 mishnayos of Beitzah with the Gemara's teachings on each, 182 verbatim quotes tagged by ten kinds, perek tabs and a filter by kind. Doc: `docs/beitza.md`. (2026-10-11)
- Piyut in the Rishonim: piyut texts located for 32 more entries (59 of 65 now) from Hebrew Wikisource where Sefaria has no machzor text (Pesach, Sukkos, Chanukah, Yom Kippur avodah, azharos, Simchas Torah ofan, Shabbos Shelach ahavah), plus Sefaria Kinnos and Selichos Polin; four new entries from Teshuva MeAhava I:1 (Rashi Zechariah 5:11, Tosafos Berachos 11a and 17b, Tosafos Rosh Hashanah 11a); calendar slots for Simchas Torah, Shabbos Bereishis and Shabbos Shelach; Bava Basra 14a moved from Rosh Hashanah to Pesach on the text. Build tools now in `dev/piyut-tools/`, Wikisource dumps in `dev/piyut-wikisource/`. (2026-10-09)
- `apps/piyut-rishonim.html` (+ `.js`, `-data.js`), new index section Tefilah & Liturgy and its first tile: Piyut in the Rishonim. Every place Rashi (Chumash, Nach, Shas) and Tosafos quote a line of piyut, 61 entries, each with the quoted line, the Rishon's words verbatim, the piyut stanza as it stands in the machzor (27 located on Sefaria), and when it is said, ordered by the calendar from Rosh Hashanah or by sefer. Doc: `docs/piyut-rishonim.md`. (2026-10-07)
- Arba Minim: corrected the origin of the murkav psul (Katzenellenbogen of Padua via Rema 126 and the Maharam Alshich in Tzfas, not Italy alone); added Chasam Sofer OC 207's thick-rind sign, strain drift and regional-strain sources (Sukkah 36a, OC 648:17), and nucellar polyembryony. (2026-10-01)
- `apps/maharils_moon.html` and index tile (Luach & Reference): Maharil's Moon. The sky over Mainz on Hoshana Rabbah night for every year of the Maharil's rabbinate (1387 to 1426) plus 2026, around the incident in Sha'arei Teshuvah OC 664:1 (quoted verbatim, linked). Night altitude chart, forty-year moonrise/sunset chart, orbit ellipse, brightness breakdown, cloud optical-depth model with time, moon-height and year sliders, and a For teaching note on clock time vs sha'os zmaniyos. Doc: `docs/maharils-moon.md`. (2026-09-30)
- `apps/arba_minim-lineage.js`: Esrog lineages section in The Four Species as Plants. Orchard-by-orchard history (Yanova/Calabria, Corfu, old Eretz Yisrael, Chazon Ish, Ordang/Braverman/Ludmir/Shlomai, Moroccan, Yemenite), what was claimed against each and who relied on it, plus the acharonim on the murkav signs. Also corrected the Chazon Ish provenance line in the strains card. (2026-09-28)
- `apps/arba_minim.html` (+ `-data.js`, `.js`) and index tile: The Four Species as Plants. Botany x sugya for esrog, lulav, hadas, aravah; grafting vs cross-breeding vs cross-pollination and what DNA can see; Deri; meshulash; esrog blemish guide by region. Sources verbatim from Sukkah 32a-36a, OC 645-648, Magen Avraham 648:23. (2026-09-27)
- `docs/` — documentation set: a master index (`docs/README.md`) plus one sub-doc per live tile (16 tiles).
- `CHANGELOG.md` — this file.
- `site-chrome.js` — one shared UI layer injected into every app and the index. Provides: a "Beta" chip with an expandable note (framed as a feature, links back to the מקור ethos); a redesigned **home button** (house icon, replaces the old 2×2 grid glyph; auto-removes the legacy inline `#lib-home`); and a **"Leave a note"** feedback panel with Google sign-in. Trigger icon: outlined speech bubble (option A).
- Login + private comments via **Firebase** (Auth + Firestore), wired in `site-chrome.js`. Dormant until `firebase-config.js` exists, so the site works unchanged until it's switched on. Sign-in is required to comment; notes are private (readable only by the owner in the Firebase console).
- `firebase-config.example.js` — template to copy to `firebase-config.js`.
- `docs/SETUP-login-comments.md` — click-by-click Firebase setup, including the Firestore security rule that keeps feedback private.
- Contributions: a single italic line in the index footer — "Free to use, always — contributions to help it grow are welcome" — linking to paypal.me/swadron. No dedicated page. Torah content stays free; support is additive.
- Live Firebase project `torah-interactive` connected: `firebase-config.js` written with real config; Google sign-in, Firestore, private security rule, and the `mswadron.github.io` authorized domain all set up.

### Wired
- Added the `site-chrome.js` include before `</body>` in all 20 live app pages and `index.html` (relative `../site-chrome.js` in `apps/`, `site-chrome.js` at root).

### Added (zmanim defaults)
- The Zmanim app now remembers your defaults: chosen location, the view (concept + filter), and a preferred shita per zman. Tap the star (★) on any method to set it as your default — the row highlights. Saved per-device with no login needed; when signed in, it syncs across devices via Firestore (`users/{uid}`). Login is additive — the Torah content and the app stay fully open.

### Changed
- Reorganized the repository for a smaller working set:
  - `apps/_archive/` now holds orphan / superseded / experimental pages that are **not** linked from `index.html`: `Trup.html` (+ `trup.js`, `trup-data.js`), `arayot-v6.html`, `clarinet-lab.html`, `trup-calibrate.html`, `zimanim.html`.
  - `dev/sources/` now holds the uncompiled `.app.js` sources (`mumim`, `negaim`, `nisyonos`, `tumah`, `haftarah`) — the `.app.compiled.js` versions remain in `apps/` and are what the pages load.
  - `dev/trup/` now holds trup reference material moved out of the repo root: `TRUP-HANDOFF.md`, `TRUP-HANDOFF.docx`, `trup_events.json`, `trup_full.json` (none are served by any app). The stale older `apps/TRUP-HANDOFF.md` was moved here as `TRUP-HANDOFF-old-2026-07-03.md`. Root now holds only `index.html` and `README.md`.

### Removed
- `apps/taamim_clarinet_synth_bundle.zip` — 3.1 MB, unreferenced.
- `apps/.fuse_hidden0000000700000001` — leftover junk from an interrupted edit.

### Fixed
- Restored `haftarah.html` (+ `haftarah.app.compiled.js`), `trup-real.html`, and `taamim_clarinet_synth.html` to `apps/` after they were briefly archived — they are live tiles linked from `index.html`.

---

_Older history predates this changelog. See git log for commit-level detail._
