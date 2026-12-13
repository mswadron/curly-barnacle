# Torah Interactive (curly-barnacle)

**Purpose:** Interactive Torah study apps, sourced verbatim from Sefaria, no unsourced claims.
**Registry:** non-work, C:\Users\mswad\Dropbox\_CLAUDE INDEX\PROJECT REGISTRY.md

## Full paths
- Local clone: C:\Users\mswad\Dropbox\curly-barnacle
- Remote: https://github.com/mswadron/curly-barnacle (GitHub Pages from main)
- Live: https://mswadron.github.io/curly-barnacle/
- Claude project folder: C:\Users\mswad\Claude\Projects\Torah JSX (1)

## Key files
- index.html (tile index), apps\*.html + *-data.js + *.js per app, docs\<app>.md per app, CHANGELOG.md, site-chrome.js

## Decisions
- Never use the JPS Gender-Sensitive Edition for English pesukim; Metsudah Chumash is used in dinah.
- House skin for new apps: tolaim/haftarah style (cream, Frank Ruhl Libre + Georgia, tekhelet accent).
- Every citation verbatim with a Sefaria link; machlokes acknowledged, never paskened.
- Push pipeline that works (2026-09-27): grant C:\Users\mswad\Dropbox\curly-barnacle to the session, drop a zip in via the device file bridge, Desktop Commander Expand-Archive + git add/commit/push. One approval click.

## Done / in work / planned
- Done 2026-10-14: Ta'amei HaMikra (trup sound lab) taken off the site until more ready; page parked at dev/trup/trup-real.html, tile removed from index.html. Restore: move back to apps/ and re-add the tile.
- Done 2026-12-13: trup removed from the repo entirely (apps/_archive Trup, trup, trup-data, trup-calibrate, taamim_clarinet_synth, clarinet-lab; dev/trup incl. recordings; docs/trup.md). It was still publicly reachable by direct URL. Everything is saved on git branch trup-archive-2026-12-13; restore with: git checkout trup-archive-2026-12-13 -- <path>.
- Done 2026-09-27: apps/arba_minim (Four Species as Plants) pushed as b0cc726.
- Done 2026-09-28: Esrog lineages section added to apps/arba_minim (arba_minim-lineage.js).
- Done 2026-10-01: Arba Minim content corrections (psul origin, Chasam Sofer thick-rind sign, strain drift, polyembryony).
- Done 2026-10-21: apps/dinah (How Old Was Dinah?, Hebrew-only, limudlab look) + Chumash tile.
- Done 2026-10-22: dinah, pause after Yehuda and overlapping births wired into the calculation.
- Done 2026-10-22: dinah, Ralbag wedding-timing slider and preset, Rabbeinu Bachya on Dinah's age.
- Done 2026-10-25: dinah, reasoning intro on every section.
- Done 2026-10-26: dinah, English version with HE / EN toggle.
- In work: none.
- Planned: Chibuk verbatim fetches; Tumah Tree B (awaiting five decisions); Ornithology Part D render approval; Sugya Scout / Source Dock.

- Done 2026-12-07: piyut-rishonim Nuremberg Machzor placements for 27 piyutim from Fraenkel (build.py NUR), checked against the article PDF Mordy supplied; "מפתח" = Fraenkel's opening number, not a folio. Open: Ktiv 1505 machzor, אודך כי עניתני fol. 209a, חייתני vs וחייתני (Prague Ms. 250) not on site, unverified.
- Done 2026-12-05: piyut-rishonim text search: 27 more places with piyut text (141 of 176). Still without: 35 (list in docs/piyut-rishonim.md).
- Done 2026-12-05: piyut-rishonim Chanukah: אעדיף כל שמונה text (Or Zarua, Shibbolei HaLeket), Hagahos Maimoniyos and Divrei HaYamim entries; 176 total, 114 with text; Chanukah PDF at C:\Users\mswad\Dropbox\curly-barnacle\dev\piyut-tools\Chanukah - Piyut in the Rishonim.pdf (untracked). Open: Shabbos Chanukah kerovah מנשה את אפרים (try Ma'agarim by hand, it has a bot check).
- Done 2026-11-24: piyut-rishonim second sweep, other Rishonim (109 new, 50 with text; 174 total).
- Done 2026-10-09: piyut-rishonim texts from Wikisource (59/65), Teshuva MeAhava entries, new slots.
- Done 2026-10-07: apps/piyut-rishonim (Piyut in the Rishonim, Rashi and Tosafos quoting piyut) + new Tefilah & Liturgy index section.
- Done 2026-09-30: apps/maharils_moon (Maharil's Moon, Hoshana Rabbah sky over Mainz 1387 to 1426) + index tile in Luach & Reference.

## Open questions
- dinah: Gur Aryeh, Karnei Ohr, Ralbag, Seder HaDoros have no published English translation; English mode shows them Hebrew only.
- dinah: no source found for naarah = 12 or for 9-month gaps (both flagged on the page).
- piyut-rishonim: 4 entries without piyut text (Beitzah 33a Lombardy yotzer, Zechariah 5:11, Shabbos 114b, Arachin 2b); RH 27a line in Geshem/Tal not identified; line "השר המשרת נער נקרא" not found; azharos day rests on Teshuva MeAhava, not a machzor rubric.
- maharils_moon: Sefer Maharil's own wording of the incident not yet checked (not on Sefaria); year of the incident not in the sources.
- arba_minim: rov meshulash line; kaneri (Canary palm) sources; HebrewBooks search on own-rooted cutting from a grafted esrog scion; read Yeshurun 33 on Chazon Ish lineage directly.
