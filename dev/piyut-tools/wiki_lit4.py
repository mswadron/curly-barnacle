# Fourth batch (2026-12-05): pages found by searching Wikisource for the lines still without text.
# Second batch of Wikisource liturgy (2026-11-24), merged into wiki_lit.json.
# Same reduction as wiki_lit.py: rendered HTML -> stanza segments; text is never retyped.
import json, re, html, urllib.parse
SRC = '/mnt/user-data/uploads/curly-barnacle/dev/piyut-wikisource'
PAGES = {
    'w_achot':    (21, "קדושתא לשמיני עצרת: אחות אשר לך כספת (ר' אלעזר הקליר)", "מנהג וורמייזא, יום א' של שמיני עצרת"),
    'w_eimat':    (22, "קדושתא לשביעי של פסח: אימת נוראותיך (ר' משה בן קלונימוס)", "רוב קהילות אשכנז, יום ח' של פסח (בשבת ובוורמייזא ומגנצא: יום ז')"),
    'w_azreishit':(23, "אזהרות: אזהרת ראשית", "מנהג אשכנז, מוסף יום ב' של שבועות"),
    'w_yisrael':  (24, "סליחה: ישראל עמך (ר' יצחק הקטן ברבי מאיר)", "מקום אמירתו לא צוין בדף"),
    'w_melech':   (25, "יוצר לראש השנה: מלך אזור גבורה (מיוחס לר' אלעזר הקליר)", "מנהגי אשכנז ואיטליה, יום א' של ראש השנה"),
    'w_einkemidat':(26, "אין כמדת בשר מדתך", "מקום אמירתו לא צוין בדף"),
}
out = json.load(open('/home/claude/piyut/wiki_lit.json', encoding='utf-8'))
for key, (n, he, nus) in PAGES.items():
    d = json.load(open(f'{SRC}/q{n}.json', encoding='utf-8-sig'))['parse']
    t = d['text']
    t = re.sub(r'<style.*?</style>', '', t, flags=re.S)
    t = re.sub(r'<sup class="reference".*?</sup>', '', t, flags=re.S)
    t = re.sub(r'<div[^>]*(toc|infobox)[^>]*>.*?</div>', '', t, flags=re.S)
    t = re.sub(r'<table.*?</table>', lambda m: '' if 'סוג:' in m.group(0) or 'מועד:' in m.group(0) else m.group(0), t, flags=re.S)  # page infobox only
    t = re.sub(r'</td>', ' </td>', t)
    t = re.sub(r'<(h[1-6])[^>]*>.*?<span[^>]*class="mw-headline"[^>]*>(.*?)</span>.*?</\1>', r'\n\n<big>\2</big>\n\n', t, flags=re.S)
    t = re.sub(r'<(h[1-6])[^>]*>(.*?)</\1>', r'\n\n<big>\2</big>\n\n', t, flags=re.S)
    t = re.sub(r'<br\s*/?>', '\n', t)
    t = re.sub(r'</(p|div|li|tr|table|dd|dt)>', '\n\n', t)
    t = re.sub(r'<(?!/?big>)[^>]+>', '', t)
    t = html.unescape(t).replace('[עריכה]', '')
    segs = []
    for para in re.split(r'\n\s*\n', t):
        lines = [l.strip() for l in para.split('\n') if l.strip()]
        # a long run with no paragraph breaks is cut every four lines, so one stanza can be shown alone
        for k in range(0, len(lines), 4 if len(lines) > 8 else len(lines) or 1):
            if lines[k:k + 4 if len(lines) > 8 else None]: segs.append('<br>'.join(lines[k:k + 4] if len(lines) > 8 else lines))
    segs = [s for s in segs if not s.startswith('קטגוריות') and not s.startswith('קטגוריה')]
    # this page: drop the work-in-progress notice and the contents list before the poem, footnote marks, and the notes after it
    segs = segs[next((i for i, x in enumerate(segs) if x.startswith('סימן')), 0):]
    if '<big>הערות</big>' in segs: segs = segs[:segs.index('<big>הערות</big>')]
    segs = [re.sub(r'\[\d+\]', '', x) for x in segs if not re.match(r'\d+(\.\d+)? ', x)]
    out[key] = dict(ref=d['title'], he=he, nusach=nus, version=f'ויקיטקסט, גרסה {d["revid"]}',
                    source='https://he.wikisource.org/', url='https://he.wikisource.org/wiki/' + urllib.parse.quote(d['title'].replace(' ', '_')),
                    segs=segs)
    print(key, d['title'], len(segs))
json.dump(out, open('/home/claude/piyut/wiki_lit.json', 'w'), ensure_ascii=False)
