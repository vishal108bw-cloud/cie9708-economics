/* Mini-markup renderer for notes & answers.
   Blocks: [def]..[/def] [chain]..[/chain] [eval]..[/eval] [app]..[/app] [verdict]..[/verdict]
   Diagrams: [diagram:key {"opt":1} Caption text]
   Inline: **bold**, *italic*; lines: "## " subhead, "- " bullet, "|" table rows. */
(function () {
  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function inline(s) {
    return escapeHtml(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }
  function renderLines(text) {
    const lines = text.split('\n');
    let html = '', i = 0, mode = null, buf = [];
    function flushList() { if (mode === 'ul') { html += '<ul>' + buf.map(b => `<li>${inline(b)}</li>`).join('') + '</ul>'; buf = []; mode = null; } }
    function flushTable() {
      if (mode === 'table') {
        const rows = buf.map(r => r.split('|').map(c => c.trim()).filter((c, idx, a) => !(idx === 0 && c === '') && !(idx === a.length - 1 && c === '')));
        html += '<table>' + rows.map((r, ri) => '<tr>' + r.map(c => ri === 0 ? `<th>${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</table>';
        buf = []; mode = null;
      }
    }
    while (i < lines.length) {
      const ln = lines[i];
      if (ln.startsWith('- ')) { flushTable(); if (mode !== 'ul') { flushList(); mode = 'ul'; } buf.push(ln.slice(2)); i++; continue; }
      if (ln.trim().startsWith('|')) { flushList(); if (mode !== 'table') { flushTable(); mode = 'table'; } buf.push(ln.trim()); i++; continue; }
      flushList(); flushTable();
      if (ln.startsWith('## ')) { html += `<h3>${inline(ln.slice(3))}</h3>`; }
      else if (ln.trim() !== '') { html += `<p>${inline(ln)}</p>`; }
      i++;
    }
    flushList(); flushTable();
    return html;
  }

  function renderBlock(tag, cls, label, content) {
    return `<div class="${cls}"><span class="tag">${label}</span>${renderLines(content.trim())}</div>`;
  }

  window.renderBody = function (src) {
    let out = '';
    // split into segments by block tags
    const re = /\[(def|chain|eval|app|verdict)\]([\s\S]*?)\[\/\1\]|\[diagram:([a-zA-Z]+)(?:\s+(\{[^}]*\}))?\s*([^\]]*)\]/g;
    let last = 0, m;
    while ((m = re.exec(src)) !== null) {
      out += renderLines(src.slice(last, m.index));
      if (m[1]) {
        const tag = m[1], content = m[2];
        if (tag === 'def') out += renderBlock(tag, 'def', 'Definition', content);
        else if (tag === 'chain') {
          const steps = content.trim().split('\n').map(s => s.trim()).filter(Boolean);
          out += `<div class="chain"><span class="tag">Chain of reasoning</span><ol>${steps.map(s => `<li>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}</ol></div>`;
        }
        else if (tag === 'eval') out += renderBlock(tag, 'evalblock', 'Evaluation', content);
        else if (tag === 'app') out += renderBlock(tag, 'appblock', 'Application', content);
        else if (tag === 'verdict') out += renderBlock(tag, 'verdict', 'Judgement', content);
      } else {
        const key = m[3];
        let opts = {};
        if (m[4]) { try { opts = JSON.parse(m[4]); } catch (e) { /* ignore */ } }
        const caption = (m[5] || '').trim();
        out += `<figure class="diagram">${EconDiagrams.render(key, opts)}${caption ? `<figcaption>${caption.replace(/</g, '&lt;')}</figcaption>` : ''}</figure>`;
      }
      last = re.lastIndex;
    }
    out += renderLines(src.slice(last));
    return out;
  };

  // strip markup for search snippets
  window.plainText = function (src) {
    return src
      .replace(/\[diagram:[^\]]*\]/g, ' ')
      .replace(/\[\/?(def|chain|eval|app|verdict)\]/g, ' ')
      .replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  };
})();
