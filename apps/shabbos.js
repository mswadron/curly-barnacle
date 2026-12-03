(function () {
  const D = window.SHABBOS_DATA;
  let lang = 'he';
  let filter = null;
  let perek = 0;
  const HL = Array.from({length:40},(_,n)=>{if(!n)return'';if(n===15)return'טו';if(n===16)return'טז';const u=['','א','ב','ג','ד','ה','ו','ז','ח','ט'],t=['','י','כ','ל'];return t[Math.floor(n/10)]+u[n%10];});
  const numLabel = (id) => { const [c, i] = id.split('-'); return lang === 'he' ? HL[+c] + ':' + HL[+i] : c + ':' + i; };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));


  const PCACHE = {};
  const perushBtn = (ref) => ref ? `<button class="prs" data-ref="${esc(ref)}" type="button">${lang === 'he' ? 'פירוש' : 'Explanation'}</button>` : '';
  const perushPanel = (ref) => ref ? `<div class="prs-panel he" data-for="${esc(ref)}" hidden></div>` : '';
  const cleanHtml = (s) => String(s).replace(/<(?!\/?(b|i|small|br)\b)[^>]*>/gi, '');
  async function openPerush(btn) {
    const ref = btn.dataset.ref;
    const panel = btn.closest('.move, .mk-side, .halacha').querySelector(`.prs-panel[data-for="${CSS.escape(ref)}"]`);
    if (!panel) return;
    if (!panel.hidden) { panel.hidden = true; btn.classList.remove('on'); return; }
    panel.hidden = false; btn.classList.add('on');
    if (PCACHE[ref]) { panel.innerHTML = PCACHE[ref]; return; }
    panel.innerHTML = `<span class="prs-wait">${lang === 'he' ? 'טוען...' : 'Loading...'}</span>`;
    const url = 'https://www.sefaria.org/api/v3/texts/Steinsaltz_on_Shabbat.' + encodeURIComponent(ref) + '?version=hebrew';
    try {
      const r = await fetch(url); if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      const v = (j.versions || [])[0]; let t = v ? v.text : null;
      const segs = Array.isArray(t) ? t.flat(Infinity) : [t];
      const body = segs.filter(Boolean).map((s) => `<p>${cleanHtml(s)}</p>`).join('');
      if (!body) throw new Error('empty');
      PCACHE[ref] = `<div class="prs-src">${lang === 'he' ? 'ביאור שטיינזלץ' : 'Steinsaltz commentary'} · <a href="https://www.sefaria.org/Steinsaltz_on_Shabbat.${esc(ref)}" target="_blank" rel="noopener">${esc(ref.replace('.', ' ').replace('-', '–'))}</a></div>${body}`;
      panel.innerHTML = PCACHE[ref];
    } catch (e) {
      panel.innerHTML = `<a href="https://www.sefaria.org/Steinsaltz_on_Shabbat.${esc(ref)}" target="_blank" rel="noopener">${lang === 'he' ? 'פתח את הביאור' : 'Open the commentary'}</a>`;
    }
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('.prs'); if (b) openPerush(b); });

  function tagChip(n, small) {
    const t = D.tags[n];
    const label = lang === 'he' ? t.he : t.en;
    return `<span class="tag t${n}${small ? ' sm' : ''}" title="${esc(lang === 'he' ? t.desc.he : t.desc.en)}"><b>${n}</b>${esc(label)}</span>`;
  }

  function renderLegend() {
    const el = $('#legend');
    el.innerHTML = Object.keys(D.tags).map((k) => {
      const n = +k, t = D.tags[n];
      const count = scope().reduce((a, m) => a + m.moves.filter((mv) => mv.tags.includes(n)).length, 0);
      return `<button class="legend-item${filter === n ? ' on' : ''}" data-tag="${n}">
        ${tagChip(n)}
        <span class="ldesc">${esc(lang === 'he' ? t.desc.he : t.desc.en)}</span>
        <span class="lcount">${count}</span>
      </button>`;
    }).join('');
    el.querySelectorAll('.legend-item').forEach((b) => b.onclick = () => {
      const n = +b.dataset.tag;
      filter = filter === n ? null : n;
      render();
    });
    $('#clear').hidden = filter === null;
  }

  function machlokesHTML(mv, dim) {
    const topic = mv.topic ? `<span class="mk-topic">${lang === 'he' ? 'מחלוקת' : 'Machlokes'}: ${esc(lang === 'he' ? mv.topic.he : mv.topic.en)}</span>` : '';
    const chip = (st) => {
      if (!st) return '';
      const links = st.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('<span class="sep">·</span>');
      return `<span class="st st-${st.kind}" title="${esc(st.hover)}">${esc(st.label)}<span class="sep">·</span>${links}</span>`;
    };
    const side = (s) => `<div class="mk-side"><div class="mk-who"><span>${esc(s.who)}</span>${chip(s.status)}
        <a class="daf" href="${s.link}" target="_blank" rel="noopener">${esc(s.daf)}</a>${perushBtn(s.ref)}</div>
        <p class="quote he">${esc(s.q)}</p>${perushPanel(s.ref)}${s.status ? `<p class="st-hover he"><b>${esc(s.status.hover_src || s.status.links[0].label)}:</b> ${esc(s.status.hover)}</p>` : ''}</div>`;
    return `<div class="move mk${dim ? ' dim' : ''}">
      <div class="move-head">${mv.tags.map((n) => tagChip(n, true)).join('')}${topic}</div>
      ${mv.intro ? `<p class="quote he mk-frame">${esc(mv.intro)}</p>` : ''}
      ${mv.sides.map(side).join('')}
      ${mv.outro ? `<p class="quote he mk-frame">${esc(mv.outro)}</p>` : ''}
    </div>`;
  }

  function moveHTML(mv) {
    const dim = filter !== null && !mv.tags.includes(filter);
    if (mv.machlokes) return machlokesHTML(mv, dim);
    return `<div class="move${dim ? ' dim' : ''}">
      <div class="move-head">${mv.tags.map((n) => tagChip(n, true)).join('')}
        <span class="who">${esc(mv.who)}</span>
        <a class="daf" href="${mv.link}" target="_blank" rel="noopener">${esc(mv.daf)}</a>${perushBtn(mv.ref)}</div>
      <p class="quote he">${esc(mv.q)}</p>${perushPanel(mv.ref)}
    </div>`;
  }

  function cardHTML(m) {
    const tagsHere = [...new Set(m.moves.flatMap((mv) => mv.tags))].sort((a, b) => a - b);
    const gap = m.gap ? `<div class="gap">
        <span class="eyebrow">${lang === 'he' ? 'מה שהגמרא מוסיפה' : 'What the Gemara adds'}<i class="ed">${lang === 'he' ? 'ניסוח העורך' : 'editor summary'}</i></span>
        <p class="${lang === 'he' ? 'he' : 'en'}">${esc(lang === 'he' ? m.gap.he : m.gap.en)}</p>
        ${lang === 'en' ? `<p class="he sub">${esc(m.gap.he)}</p>` : ''}
      </div>` : '';
    const moves = m.pending
      ? `<div class="pending">${lang === 'he' ? 'הגמרא על משנה זו טרם נשלפה ונבדקה. לא נכתב כאן דבר שאינו מן המקור.' : 'The Gemara on this Mishnah has not been pulled and checked yet. Nothing is written here that is not from the source.'}</div>`
      : m.moves.map(moveHTML).join('');
    const hal = m.halacha ? `<div class="halacha"><span class="eyebrow">${lang === 'he' ? 'הלכה' : 'Halacha'}</span>
        <span class="who">${esc(m.halacha.who)}</span> <a class="daf" href="${m.halacha.link}" target="_blank" rel="noopener">${esc(m.halacha.daf)}</a>${perushBtn(m.halacha.ref)}
        <p class="quote he">${esc(m.halacha.q)}</p>${perushPanel(m.halacha.ref)}</div>` : '';
    const asks = (m.asks || []).map((k) => `<div class="ask">
        <span class="eyebrow">${lang === 'he' ? 'שאלה' : 'Question'}<i class="ed">${esc(lang === 'he' ? k.by.he : k.by.en)}</i></span>
        <p class="${lang === 'he' ? 'he' : 'en'} ask-q">${esc(lang === 'he' ? k.q.he : k.q.en)}</p>
        ${lang === 'en' ? `<p class="he sub">${esc(k.q.he)}</p>` : ''}
        ${(k.answers || []).map((r) => `<div class="move ans"><div class="move-head"><span class="who">${esc(r.who)}</span>
          <a class="daf" href="${r.link}" target="_blank" rel="noopener">${esc(r.daf)}</a></div>
          <p class="quote he">${esc(r.q)}</p></div>`).join('')}
      </div>`).join('');
    return `<article class="card${m.pending ? ' is-pending' : ''}" id="m${m.id}">
      <header class="card-head">
        <div class="num">${numLabel(m.id)}</div>
        <div class="names"><h2 class="he">${esc(m.name.he)}</h2>${lang === 'en' ? `<div class="en-name">${esc(m.name.en)}</div>` : ''}</div>
        <div class="count">${m.pending ? '' : `<b>${tagsHere.length}</b><span>${lang === 'he' ? 'סוגים' : 'types'}</span>`}</div>
      </header>
      <div class="mishnah"><span class="eyebrow">${lang === 'he' ? 'משנה' : 'Mishnah'} · <a href="${m.link}" target="_blank" rel="noopener">${esc(m.ref)}</a></span>
        <p class="he mtext">${esc(m.text)}</p></div>
      ${gap}
      ${m.moves.length || m.pending ? `<div class="moves"><span class="eyebrow">${lang === 'he' ? 'הגמרא' : 'The Gemara'}</span>${moves}</div>` : ''}
      ${asks}
      ${hal}
      <div class="simen"><span class="eyebrow">${lang === 'he' ? 'סימן' : 'Mnemonic'}</span><span class="blank">${lang === 'he' ? 'יתווסף' : 'to come'}</span></div>
    </article>`;
  }

  function scope() { return perek ? D.mishnayos.filter((m) => m.perek === perek) : D.mishnayos; }

  function renderNav() {
    const btn = (n, label) => `<button data-p="${n}" class="${perek === n ? 'on' : ''}">${label}</button>`;
    $('#pereknav').innerHTML = btn(0, lang === 'he' ? 'כל המסכת' : 'All') +
      D.perakim.map((p) => btn(p.n, lang === 'he' ? `${HL[p.n]} · ${p.he}` : `${p.n} · ${p.en}`)).join('');
    $('#pereknav').querySelectorAll('button').forEach((b) => b.onclick = () => { perek = +b.dataset.p; render(); window.scrollTo({ top: 0 }); });
    const mn = $('#mishnanav');
    if (!perek) { mn.hidden = true; mn.innerHTML = ''; return; }
    const ms = D.mishnayos.filter((m) => m.perek === perek);
    mn.hidden = false;
    mn.innerHTML = `<span class="mlabel">${lang === 'he' ? 'משנה' : 'Mishnah'}</span>` +
      ms.map((m) => `<button data-m="${m.id}" title="${esc(m.name.he)}">${lang === 'he' ? HL[+m.id.split('-')[1]] : m.id.split('-')[1]}</button>`).join('');
    mn.querySelectorAll('button').forEach((b) => b.onclick = () => jumpTo(b.dataset.m));
  }

  function jumpTo(id) {
    const el = document.getElementById('m' + id);
    if (!el) return;
    document.querySelectorAll('#mishnanav button').forEach((b) => b.classList.toggle('on', b.dataset.m === id));
    history.replaceState(null, '', '#m' + id);
    el.scrollIntoView({ block: 'start' });
  }

  function render() {
    document.documentElement.lang = lang;
    $('#title').textContent = D.title.he;
    $('#masechta').textContent = D.title.sub + (lang === 'en' ? ' · ' + D.title.suben : '');
    $('#subtitle').textContent = lang === 'en' ? D.title.en : '';
    $('#intro').innerHTML = `<p class="${lang}">${esc(D.intro[lang])}</p>`;
    $('#intro').dir = lang === 'he' ? 'rtl' : 'ltr';
    $('#legend-title').textContent = lang === 'he' ? 'דרכי הלימוד: אחד עשר סוגים' + (perek ? ' · פרק ' + HL[perek] : '') : 'Eleven kinds of teaching' + (perek ? ' · Perek ' + perek : '');
    $('#legend-hint').textContent = lang === 'he' ? 'לחץ על סוג כדי להדגיש אותו בכל המשניות' : 'Tap a type to highlight it across every Mishnah';
    $('#clear').textContent = lang === 'he' ? 'הצג הכל' : 'Show all';
    renderLegend();
    renderNav();
    const list = filter === null ? scope() : scope().filter((m) => m.moves.some((mv) => mv.tags.includes(filter)));
    let html = '', last = 0;
    for (const m of list) {
      if (m.perek !== last) {
        const p = D.perakim[m.perek - 1];
        html += `<h2 class="perek-head"><span class="pl">${lang === 'he' ? 'פרק ' + HL[p.n] : 'Perek ' + p.n}</span> <span class="he">${esc(p.he)}</span>${lang === 'en' ? ` <span class="pen">${esc(p.en)}</span>` : ''}</h2>`;
        last = m.perek;
      }
      html += cardHTML(m);
    }
    $('#cards').innerHTML = html || `<p class="empty">${lang === 'he' ? 'אין משניות מסוג זה בפרק זה.' : 'No Mishnayos of this type in this perek.'}</p>`;
    document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  }

  document.querySelectorAll('.lang button').forEach((b) => b.onclick = () => { lang = b.dataset.lang; render(); });
  const ZS = [0.85, 1, 1.15, 1.3, 1.5, 1.75];
  let zi = 1;
  try { const v = localStorage.getItem('limud-fs2'); if (v !== null) zi = Math.min(ZS.length - 1, Math.max(0, +v)); } catch (e) {}
  function applyZ() {
    document.documentElement.style.setProperty('--z', ZS[zi]);
    document.querySelectorAll('.fs button').forEach((b) => { b.disabled = (b.dataset.fs === '-1' && zi === 0) || (b.dataset.fs === '1' && zi === ZS.length - 1); });
    try { localStorage.setItem('limud-fs2', zi); } catch (e) {}
  }
  document.querySelectorAll('.fs button').forEach((b) => b.onclick = () => { zi = Math.min(ZS.length - 1, Math.max(0, zi + +b.dataset.fs)); applyZ(); });
  applyZ();
  $('#clear').onclick = () => { filter = null; render(); };
  const h = (location.hash || '').match(/^#m(\d+)-(\d+)$/);
  if (h) perek = +h[1];
  render();
  if (h) jumpTo(h[1] + '-' + h[2]);
})();
