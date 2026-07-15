/* Routing + page rendering for notes.html / answers.html / index.html */
(function () {
  window.NOTES = window.NOTES || [];
  window.QUESTIONS = window.QUESTIONS || [];

  function el(html) { const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }

  /* ---------- NOTES PAGE ---------- */
  window.initNotesPage = function () {
    const side = document.getElementById('sidebar');
    const main = document.getElementById('main');
    // sidebar: topic tree
    let sb = '';
    SYLLABUS.forEach(t => {
      sb += `<details open><summary>${t.id} ${t.title}</summary><ul>`;
      t.subs.forEach(s => { sb += `<li><a href="#${s.id}" data-sub="${s.id}">${s.id} ${s.title}</a></li>`; });
      sb += `</ul></details>`;
    });
    side.innerHTML = sb;

    function show(subId) {
      let sub = null, topic = null;
      SYLLABUS.forEach(t => t.subs.forEach(s => { if (s.id === subId) { sub = s; topic = t; } }));
      if (!sub) { subId = '7.1'; topic = SYLLABUS[0]; sub = topic.subs[0]; }
      document.querySelectorAll('#sidebar a').forEach(a => a.classList.toggle('current', a.dataset.sub === subId));
      let h = `<h1 class="pagetitle">${sub.id} ${sub.title}</h1><p class="pagesub">Topic ${topic.id}: ${topic.title} — A Level content</p>`;
      sub.bullets.forEach(([bid]) => {
        const note = NOTES.find(n => n.id === bid);
        if (note) {
          h += `<article class="note" id="n-${bid}">
            <div class="refline"><span class="badge${Number(topic.id) >= 9 ? ' macro' : ''}">${bid}</span>${Number(topic.id) >= 9 ? 'Macro' : 'Micro'}</div>
            <h2 class="itemtitle">${note.title}</h2>${renderBody(note.body)}</article>`;
        } else {
          h += `<article class="note" id="n-${bid}"><div class="refline"><span class="badge">${bid}</span></div><p class="nores">Note missing.</p></article>`;
        }
      });
      main.innerHTML = h;
    }
    function route() {
      const hash = decodeURIComponent(location.hash.slice(1));
      if (!hash) { show('7.1'); return; }
      // full bullet id like 7.4.3 -> its sub-topic page, scrolled
      const parts = hash.split('.');
      const subId = parts.slice(0, 2).join('.');
      show(subId);
      if (parts.length === 3) {
        const t = document.getElementById('n-' + hash);
        if (t) t.scrollIntoView({ block: 'start' });
      } else { window.scrollTo(0, 0); }
    }
    window.addEventListener('hashchange', route);
    route();
  };

  /* ---------- ANSWERS PAGE ---------- */
  window.initAnswersPage = function () {
    const side = document.getElementById('sidebar');
    const main = document.getElementById('main');
    const sessions = [];
    QUESTIONS.forEach(q => { if (!sessions.includes(q.session)) sessions.push(q.session); });
    const sessName = s => ({ m: 'Feb/Mar', s: 'May/Jun', w: 'Oct/Nov' }[s[0]] + ' 20' + s.slice(1));
    let sb = '';
    sessions.forEach(sess => {
      const qs = QUESTIONS.filter(q => q.session === sess);
      sb += `<details open><summary>${sessName(sess)} (v${qs[0].variants.join('/')})</summary><ul>`;
      qs.forEach(q => { sb += `<li><a href="#${q.id}" data-q="${q.id}">Q${q.number} · ${q.short}</a></li>`; });
      sb += `</ul></details>`;
    });
    side.innerHTML = sb;

    function show(qid) {
      const q = QUESTIONS.find(x => x.id === qid) || QUESTIONS[0];
      document.querySelectorAll('#sidebar a').forEach(a => a.classList.toggle('current', a.dataset.q === q.id));
      const isMacro = q.syllabus.some(s => parseInt(s) >= 9);
      let h = `<article class="answer" id="a-${q.id}">
        <div class="refline"><span class="badge${isMacro ? ' macro' : ''}">${q.paper}</span>Question ${q.number} · ${q.marks} marks · syllabus ${q.syllabus.join(', ')}${q.variants.length > 1 ? ' · identical in variants ' + q.variants.join(' & ') : ''}</div>
        <h2 class="itemtitle">${q.question.replace(/</g, '&lt;').replace(/\n/g, '<br>')}</h2>`;
      const ans = window.ANSWERS && window.ANSWERS[q.id];
      h += ans ? renderBody(ans) : '<p class="nores">Answer missing.</p>';
      h += `</article>`;
      main.innerHTML = h;
      window.scrollTo(0, 0);
    }
    function route() {
      const hash = decodeURIComponent(location.hash.slice(1));
      show(hash || (QUESTIONS[0] && QUESTIONS[0].id));
    }
    window.addEventListener('hashchange', route);
    route();
  };

  /* ---------- SEARCH ---------- */
  function buildIndex() {
    const idx = [];
    NOTES.forEach(n => {
      let sub = null, topic = null;
      SYLLABUS.forEach(t => t.subs.forEach(s => s.bullets.forEach(b => { if (b[0] === n.id) { sub = s; topic = t; } })));
      idx.push({
        kind: 'note', id: n.id, title: `${n.id} ${n.title}`,
        url: `notes.html#${n.id}`,
        primary: (n.title + ' ' + (n.tags || []).join(' ') + ' ' + (sub ? sub.title : '')).toLowerCase(),
        body: plainText(n.body).toLowerCase(),
        snippet: plainText(n.body).slice(0, 150)
      });
    });
    QUESTIONS.forEach(q => {
      const ans = (window.ANSWERS && window.ANSWERS[q.id]) || '';
      idx.push({
        kind: 'question', id: q.id, title: `${q.paper} Q${q.number} — ${q.short}`,
        url: `answers.html#${q.id}`,
        primary: (q.short + ' ' + (q.tags || []).join(' ') + ' ' + q.question).toLowerCase(),
        body: plainText(ans).toLowerCase(),
        snippet: q.question.replace(/\n/g, ' ').slice(0, 160)
      });
    });
    return idx;
  }

  window.runSearch = function (query) {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return { primary: [], secondary: [] };
    const idx = window._searchIdx || (window._searchIdx = buildIndex());
    const primary = [], secondary = [];
    idx.forEach(item => {
      const inPrimary = terms.every(t => item.primary.includes(t));
      const inBody = terms.every(t => item.primary.includes(t) || item.body.includes(t));
      if (inPrimary) primary.push(item);
      else if (inBody) secondary.push(item);
    });
    return { primary, secondary };
  };

  window.initSearchUI = function () {
    const box = document.getElementById('q');
    const out = document.getElementById('results');
    if (!box) return;
    function render() {
      const q = box.value.trim();
      if (q.length < 2) { out.innerHTML = '<p class="nores">Type a topic — e.g. “monopsony”, “Phillips curve”, “externality tax”.</p>'; return; }
      const { primary, secondary } = runSearch(q);
      function list(items) {
        return items.map(it => `<div class="result"><span class="kind ${it.kind}">${it.kind === 'note' ? 'Note' : 'Answer'}</span><a href="${it.url}">${it.title.replace(/</g, '&lt;')}</a><div class="snippet">${it.snippet.replace(/</g, '&lt;')}…</div></div>`).join('');
      }
      let h = '';
      h += `<div class="search-results"><h2>Primary matches (${primary.length})</h2>${primary.length ? list(primary) : '<p class="nores">None.</p>'}`;
      h += `<h2>Secondary matches (${secondary.length})</h2>${secondary.length ? list(secondary.slice(0, 30)) : '<p class="nores">None.</p>'}</div>`;
      out.innerHTML = h;
    }
    box.addEventListener('input', render);
    render();
    box.focus();
  };

  // topbar quick search -> jump to index.html search
  window.wireTopSearch = function () {
    const s = document.getElementById('topsearch');
    if (!s) return;
    s.addEventListener('keydown', e => {
      if (e.key === 'Enter' && s.value.trim()) {
        location.href = (location.pathname.endsWith('index.html') || location.pathname.endsWith('/')) ?
          '#' : 'index.html?q=' + encodeURIComponent(s.value.trim());
        if (document.getElementById('q')) { document.getElementById('q').value = s.value.trim(); document.getElementById('q').dispatchEvent(new Event('input')); }
      }
    });
  };
})();
