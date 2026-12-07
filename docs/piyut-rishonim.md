# Piyut in the Rishonim · פיוט בדברי הראשונים

**Seder:** Tefilah & Liturgy
**Tile:** [apps/piyut-rishonim.html](../apps/piyut-rishonim.html)
**Status:** Live (linked from index.html), added 2026-10-07

## What it covers
An index of every place Rashi and Tosafos quote a line of piyut: 65 entries, Rashi on Chumash (2), Rashi on Nach (18), Rashi on Shas (3), Tosafos (42). Each entry leads with the quoted line, then the Rishon's words with the quotation in bold (short excerpt, or the whole dibbur on request), then where in the year the piyut is said and how that is known. Selecting an entry opens the machzor page on the left: the piyut stanza block that holds the line, with the quoted line underlined, and a control to widen the view by twenty stanzas on each side.

Only Rishonim who quote piyut lines are included, not those who discuss whether piyutim should be said.

Order: by the calendar from Rosh Hashanah (Rosh Hashanah, Aseres Yemei Teshuvah, Yom Kippur, Sukkos, Shemini Atzeres, Simchas Torah, Shabbos Bereishis, Chanukah, Taanis Esther, the four parshiyos, Shabbos HaGadol, Pesach, Shavuos azharos, Shabbos Shelach, Tisha B'Av, weekday, unplaced), or by sefer. Filters: by sefer, and by whether the piyut text was located.

## Sources
All Rishon text verbatim from Sefaria: Shas with Rashi and Tosafos (Vilna), Rashi on Torah (Rosenbaum and Silbermann), Rashi on Nach. Piyut text verbatim from Sefaria where it has the piyut (Koren Rosh Hashanah shacharis, Machzor Rosh Hashanah Sefard musaf days 1 and 2, Selichos Lita and Polin, Kinnos Ashkenaz, Yotzros for Shekalim, Zachor, Parah, HaChodesh, Shabbos HaGadol, Esther, Yotzer Or) and otherwise from Hebrew Wikisource, fetched by MediaWiki API and reduced to stanzas by `dev/piyut-tools/wiki_lit.py` (the raw page dumps with revision ids are in `dev/piyut-wikisource/`). Wikisource pages used: אור ישע מאושרים, אפיק רנן ושירים, ארחץ בנקיון כפות (with the silluk כי אקח מועד), אי פתרוס בעברך, אשוחח נפלאותיך צור עולמים, אשישת שלוחתו, אמת יהגה חכי, וחיות אשר הנה מרובעות כסא, אין צור חלף, אודך כי אנפת, אסירים אשר בכושר שעשעת, שש מאות נקראות, אשנבי שחקים, ליל שמורים אור עולמו נגלה. Each entry and each piyut links to its page and names the edition or revision. Wording differences between the Rishon and the text before us are noted beside the piyut.

Where each piyut is said rests on one of: the machzor or Wikisource page it was found in (which states the custom); the Rishon's own words; the editor's bracketed note on Sefaria; or another source named in the note. Prior lists: Seder HaDoros, index "פייט"; Teshuva MeAhava I:1 (R. Elazar Fleckeles, Prague 1793), which lists piyutim cited by Rashi and Tosafos with their place in the machzor and supplied four entries here (Rashi Zechariah 5:11, Tosafos Berachos 11a and 17b, Tosafos Rosh Hashanah 11a).

## Files
- `apps/piyut-rishonim.html` — page and styles (shaar-blatt skin: Frank Ruhl Libre + Crimson Pro, paper #f7f2e9, maroon #5a1421).
- `apps/piyut-rishonim.js` — renderer (calendar or sefer grouping, entry excerpting, machzor rail).
- `apps/piyut-rishonim-data.js` — `window.PIYUT_DATA`: slots, sections, liturgy sources with segments, entries with Rishon HTML and anchored piyut blocks. Built by `dev/piyut-tools/build.py` from `entries.py` (the citations, quotes and anchors), `calendar_map.py` (placements with their basis), the harvested Sefaria texts (`harvest.json`, kept outside the repo) and `wiki_lit.json`; not hand-edited. Every quote is checked against the Rishon text and every anchor against the piyut text, nikud-insensitive, or the build fails.

## Notes
- 61 of 65 entries have the piyut text located (Sefaria or Wikisource). Not found: the Lombardy yotzer in Rashi Beitzah 33a; "רביעית היא שמינית" (Rashi Zechariah 5:11); "אחר גמר מיצוי אכול בדצוי ורצוי" (Tosafos Shabbos 114b); the tzitzis silluk of R. Yosef Tov Elem (Tosafos Arachin 2b). Tosafos Rosh Hashanah 27a cites the Kalir's Geshem and Tal for their view, not a line; both piyutim are shown from their openings and the intended line is not identified. "אור יום הנף" (Tosafos Berachos 11a) is the bikur in R. Meir Sheliach Tzibur's maariv ליל שמורים אור ישראל, second night of Pesach. Also not found: the line "השר המשרת נער נקרא" (Tosafos Yevamos 16b and Chullin 60a); its companion line is in the ofan אשנבי שחקים.
- Tosafos Bava Basra 14a ("תבנית אות יוסף עמודיו עשה כסף") is in R. Shlomo HaBavli's Pesach yotzer אור ישע מאושרים, said on the first day of Pesach, not in a Rosh Hashanah yotzer as first placed.
- Tosafos Menachos 41b's "רבי שלמה ספרדי" is the ahavah שש מאות נקראות attributed to ibn Gabirol, said in Eastern Ashkenaz on Shabbos Parshas Shelach.
- Tosafos Sukkah 36b's אשישת שלוחתו is a pesicha said in Worms on Shabbos Bereishis.
- Divrei HaYamim commentary is Sefaria's פירוש המיוחס לרש"י.
- Rashi on Daniel quotes "שבועים ששה"; the siddur has "שבעים שבעה".
- Tosafos Chagigah 12a attributes the Shekalim silluk line to R. Binyamin.
- Yom Kippur placements rest on Tosafos' "פייס דתרומת הדשן ... בסדר יום הכפורים" (confirmed by Maaseh Rokeach).
- Azharos placed on Shavuos on the strength of Teshuva MeAhava I:1 §47 (azharos are a Shavuos genre); the day is not stated in the Wikisource page of אמת יהגה חכי. Six entries unplaced.

## Second sweep, 2026-11-24: the other Rishonim
109 more places, found by searching Sefaria for the formulas Rishonim use to cite a payetan (יסד הפייט, וכן יסד, בפיוט, הקליר, ביוצר, בקרובץ, באזהרות and others) across the Rishonim on Chumash and Nach, on Shas and Avos, and in halachah and minhag. Every quote is checked by the build against the Rishon's text as fetched; nothing is typed by hand.
- Sections added: שאר ראשונים על התורה (Chizkuni, Da'as Zekenim, Hadar Zekenim, Riva, Paaneach Raza, Rabbeinu Bachya, Rashbam, Ramban, Ibn Ezra, Abarbanel), שאר ראשונים על הש"ס ועל אבות (Tosafos Yeshanim, Tosafos Shantz, Ritva, Meiri, Rosh, Mordechai, Rabbeinu Yonah, Rashbatz, Abarbanel), ספרי הלכה ומנהג (Machzor Vitry, Siddur Rashi, Kol Bo, Or Zarua, Tur, Shibbolei HaLeket, Sefer HaMachria, Smag, Seder Troyes, Maharam, Tashbetz, Abudarham, Sefer Chasidim, Maharil, Terumas HaDeshen, Tashbetz Katan). Abarbanel, Rashbatz, Maharil and Terumas HaDeshen are late Rishonim.
- Calendar slots added: Purim, Shabbos. "Shavuos: Azharos" renamed "Shavuos and Azharos".
- Piyut text: 50 of the 109 located, matched automatically against every liturgy source on file (a whole line, or its opening words when the line breaks across stanzas; matches on a shared verse only are excluded by hand in build.py NOAUTO). 18 more Wikisource pages fetched for this (dev/piyut-tools/wiki_lit2.py; dumps q1-q18 in dev/piyut-wikisource/).
- Placement: from the machzor page where the line was found; otherwise only what the Rishon himself says (basis "כך כתב"); otherwise unplaced.
- Left out: paraphrases without the payetan's words (Smag Asin 209, Tosafos Rid Kiddushin 11a); Piskei Tosafos (a digest of Tosafos already indexed); "Rosh on Torah", which is the Hadar Zekenim text again; Ibn Ezra on Koheles 5:1, who quotes Kalir only to argue against saying piyutim; running commentaries on a piyut (Or Zarua II 256 on אלהי הרוחות, Machzor Vitry on the Aramaic Shavuos piyutim).
- Not searched or not on Sefaria: Rokeach, Sefer HaManhig, Minhagei Maharil, Orchos Chaim, Hagahos Maimoniyos, Raavyah, Eshkol, Ittim, Raavan, Sefer HaPardes. Shaarei Teshuvah and Ramban's Milchamos and Derashos not searched.
- Build: dev/piyut-tools/build.py now carries every previously published entry over from the last build unchanged (frozen-data.js = the published data file), and builds only entries whose Rishon text is in the current harvest.

## Chanukah, 2026-12-05
- אעדיף כל שמונה, Kalir's kedushta of eighteen for a weekday Shacharis of Chanukah (Romaniote, Italian and Ashkenaz, chiefly Mainz; no longer said), fetched from Wikisource as w_aadif (dev/piyut-tools/wiki_lit3.py; dump dev/piyut-wikisource/q19.json). It is the "תפילת אעדיף" of Or Zarua II 322 (line from the expansion poem נר חנוכה) and the "שמונה עשרה של חנוכה" of Shibbolei HaLeket, Milah 7 (stanza ג). Anchors set by hand in entries_more.py EXTRA.
- Hagahos Maimoniyos, Chanukah 4:1 quotes "צרור מלהדליק בנר ישן" from the same kerovah. Not on Sefaria; text from Wikisource (dev/piyut-tools/ws_rishon.json, dump q20.json), and the entry links to Wikisource. build.py loads ws_rishon.json into the harvest and uses its url.
- Divrei HaYamim I 28:19 (commentary attributed to Rashi): the 500 by 500 derashah "מיוסד בסלוק קרובץ של שבת חנוכה המתחיל מנשה את אפרים". The kerovah was not found on Sefaria, Wikisource, Wikipedia or the web; Ma'agarim is the next place to look but blocks automated access.

## Text search, 2026-12-05
Each of the 62 lines without text was searched in Sefaria (Liturgy) and in Wikisource full text. 27 now have the piyut text.
- New Sefaria liturgy sources (entries.py LIT): shab_yotzer (El Adon), eleh_ezkera (Koren), avodah (Metsudah, Amitz Koach), rh_eiladon (Metsudah, כבודו אהל), kieshmera (Siddur Sefard zemirot), gabirol_neg (ibn Gabirol azharos, Vilna), mv_shmini (Machzor Vitry 464, the Shemini Atzeres maariv).
- New Wikisource pages (dev/piyut-tools/wiki_lit4.py, dumps q21-q26): w_achot (אחות אשר לך כספת, Shemini Atzeres, Worms: Rashi Zechariah 5:11), w_eimat (אימת נוראותיך, last days of Pesach: Chizkuni, Hadar Zekenim, Tosafos Shantz on "שליש רום מימות"), w_azreishit (אזהרת ראשית, second day of Shavuos: Chizkuni, Da'as Zekenim), w_yisrael (selicha ישראל עמך: Da'as Zekenim and Hadar Zekenim on "מתקן רטיה"; place not stated), w_melech (מלך אזור גבורה, first day Rosh Hashanah: Da'as Zekenim), w_einkemidat (אין כמדת בשר מדתך: Hadar Zekenim; place not stated).
- Hand anchors (entries_more.py EXTRA) where the Rishon's wording differs from the machzor; each carries a note giving both readings.
- Still without text (35): Divrei HaYamim I 28:19 (kerovah מנשה את אפרים); Beitzah 33a (Lombardy yotzer); Arachin 2b (R. Yosef Tov Elem silluk); "אחר גמר מיצוי" (Tosafos Shabbos 114b, Smag, Seder Troyes); Chizkuni Ex 12:2, 13:17, Num 19:21; Da'as Zekenim Num 29:2; Hadar Zekenim Ex 16:14, 19:20, 20:15; Riva Deut 14:23; Paaneach Raza Beshalach 12, Emor 5; Rabbeinu Bachya Gen 2:7, Ex 7:25, 25:10, Num 19:2; Tosafos Yeshanim Yoma 3a, 21b; Meiri Taanis 30b; Rabbeinu Yonah and Magen Avos (יונה פותה); Nachalas Avos (בן אדמה); Machzor Vitry 287; Shibbolei HaLeket 28:10, 207, 218 and Sefer HaMachria (Pesach and Shabbos HaGadol kerovos); Maharam 441; Tashbetz I 92; Maharil 58; Tashbetz Katan 465.
- Placement noted but not applied: HaKsav VeHaKabbalah (Shemos 14:22) says "פנו כאן וכאן שליש רום מימות" is said on the last day of Pesach, which agrees with the Wikisource page. Shibbolei HaLeket 28:10 says בטל תחייה להחיותם is in אחות אשר לך כספת; the Wikisource text has no such line.

## Manuscript witness, 2026-12-07
- Superseded, see below. build.py WITNESS adds a note to a liturgy source, rendered on its machzor page (piyut-rishonim.js) and in the Chanukah PDF: the 1331 Nuremberg Machzor has אודך כי אנפת בי (fol. 19a, the piyut Rashi quotes) and אין צור חלף (fol. 22a, the one Tosafos quotes) in the same first-Shabbos Chanukah cycle, as identified by Fraenkel, pp. 49-50 (https://www.nli.org.il/media/1862/fraenkel_j_a.pdf#page=49). Supplied by Mordy; the PDF could not be opened from here (NLI bot check).
- Not added: Ktiv record for a 1505 machzor (NLI docId PNX_MANUSCRIPTS997010489362705171) gives Menachem ben Makhir's אודך כי עניתני at fol. 209a; Ktiv transcribes "חייתני" there and "וחייתני" for Prague Ms. 250. No Rishon on the site quotes this piyut, and the reading has not been checked on the images.

## Nuremberg Machzor placements (Fraenkel), 2026-12-07
- Source: Yona and Avraham Fraenkel, תפילה ופיוט במחזור נירנברג (Jerusalem, Shevat 5768), https://www.nli.org.il/media/1862/fraenkel_j_a.pdf; read from the copy Mordy attached. Index of piyutim pp. 81-95, of selichos pp. 124-136.
- Fraenkel cites the machzor by "מפתח" (his opening number: part א/ב/ג and number), not by folio. So אודך כי אנפת is מפתח א19 and אין צור חלף מפתח א22, both for the first Shabbos of Chanukah (p. 49); the earlier "fol. 19a / 22a" wording was wrong and is replaced.
- build.py NUR lists 27 liturgy sources with purpose (as the machzor gives it), opening and page; rendered as a note on each machzor page with a link to the page in the PDF.
- Placement changed on Fraenkel's evidence: ישראל עמך (w_yisrael) is a selicha for the Behab fasts (מפתח א13, p. 99), new slot "bahab". Also listed: זכור ברית (אבדנו מארץ) for Behab, Erev Rosh Hashanah and Neilah (א16, p. 99).
- Fraenkel p. 70 n. 387 has Menachem ben Makhir's "אודך כי עניתני חייתני" as a Shabbos Chanukah yotzer, מפתח א23; not on the site (no Rishon quotes it).
- Not in the Nuremberg Machzor per Fraenkel or not found in his index: אעדיף כל שמונה, אחות אשר לך כספת (discussed p. 36 as Worms usage), אדון אימנני, האדיר בשמי עליות, אין כמדת בשר מדתך, בלולי אש ומימות (p. 59).
