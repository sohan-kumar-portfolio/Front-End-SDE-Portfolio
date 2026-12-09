/* SimplyLegal concept demo.
   Everything runs in the browser. Answers are pre-written per topic (see data.js) so the
   demo works offline. In a real product, runSearch() is where retrieval and a model
   call would go, and answers would be generated only from the retrieved sources. */
(() => {
  'use strict';

  const { SOURCES, TOPICS, TYPE_LABELS, FLOW, JURISDICTIONS } = window.PLAINLAW;
  const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

  const state = {
    topic: null,
    jur: 'nsw',
    mode: 'plain',
    type: 'all',
    readerId: null,
    readerOpener: null,
    timer: null,
    flow: { open: false, step: 0, answers: {} }
  };

  /* ---------- Helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const clear = (node) => { while (node.firstChild) node.removeChild(node.firstChild); };
  function el(tag, props, ...kids) {
    const node = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => {
      if (k === 'class') node.className = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    });
    kids.flat().forEach((c) => { if (c !== null && c !== undefined) node.append(c); });
    return node;
  }
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };
  const say = (msg) => { $('status').textContent = msg; };
  const jurLabel = () => JURISDICTIONS.find((j) => j.v === state.jur).label;

  /* ---------- Theme and text size ---------- */
  const SIZE_NAMES = ['100%', '112%', '125%'];
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('theme-toggle').setAttribute('aria-pressed', String(theme === 'dark'));
  }
  function applySize(n) {
    const size = Math.max(0, Math.min(2, n));
    document.documentElement.setAttribute('data-size', String(size));
    $('size-down').disabled = size === 0;
    $('size-up').disabled = size === 2;
    return size;
  }
  function currentSize() { return Number(document.documentElement.getAttribute('data-size')) || 0; }

  /* ---------- Matching ---------- */
  function tokenise(text) {
    const norm = ' ' + text.toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    return { norm, words: norm.trim().split(' ') };
  }
  function score(keywords, text) {
    const { norm, words } = tokenise(text);
    return keywords.reduce((n, k) => {
      const hit = k.indexOf(' ') > -1
        ? norm.indexOf(' ' + k + ' ') > -1
        : words.some((w) => w === k || (k.length >= 5 && w.indexOf(k) === 0));
      return n + (hit ? 1 : 0);
    }, 0);
  }
  function findTopic(query) {
    let best = null;
    let bestScore = 0;
    TOPICS.forEach((t) => {
      const s = score(t.keywords, query);
      if (s > bestScore) { best = t; bestScore = s; }
    });
    return best;
  }

  /* ---------- Search ---------- */
  function runSearch(query, topicId, opts) {
    const q = query.trim();
    if (!q) {
      say('Type a question to search.');
      $('q').focus();
      return;
    }
    $('q').value = q;
    closeGuide();
    closeJur();
    closeReader(false);
    say('Searching sources…');
    document.body.classList.add('loading');
    clearTimeout(state.timer);
    state.timer = setTimeout(() => {
      state.topic = topicId ? TOPIC_BY_ID[topicId] : findTopic(q);
      state.type = 'all';
      document.body.classList.remove('loading');
      render();
      say(state.topic ? 'Showing ' + state.topic.sources.length + ' sources for ' + jurLabel() + '.' : 'No match found for that question.');
      if (opts && opts.focus && state.topic) $('answer-h').focus();
    }, 400);
  }

  /* ---------- Render ---------- */
  function render() {
    const t = state.topic;
    $('answer-card').hidden = !t;
    $('followup').hidden = !t;
    $('sources-section').hidden = !t;
    $('empty').hidden = !!t;
    clear($('thread'));
    renderSidebar();
    if (!t) return;
    renderAnswer(t);
    renderFollowChips(t);
    renderFilters(t);
    renderSources(t);
  }

  function renderSidebar() {
    const t = state.topic;
    const path = $('topic-path');
    clear(path);
    (t ? t.path : ['Housing']).forEach((name, i, arr) => {
      const li = el('li', { style: 'padding-left:' + i * 0.9 + 'rem' });
      if (t && i === arr.length - 1) { li.setAttribute('aria-current', 'page'); li.textContent = name; }
      else li.append(el('span', { class: 'crumb' }, name));
      path.append(li);
    });
    const related = $('related');
    clear(related);
    (t ? t.related : TOPICS[0].related).forEach((r) => {
      related.append(el('li', null, el('button', { type: 'button', class: 'linklike', onclick: () => runSearch(r.q, r.topic) }, r.q)));
    });
  }

  function citeLink(id, topic) {
    const n = topic.sources.indexOf(id) + 1;
    return el('a', {
      href: '#src-' + id, class: 'cite', 'aria-label': 'Source ' + n + ': ' + SOURCES[id].title,
      onclick: (e) => { e.preventDefault(); openReader(id, e.currentTarget); }
    }, '[' + n + ']');
  }
  function appendSegments(node, segments, topic) {
    segments.forEach((seg) => node.append(typeof seg === 'string' ? document.createTextNode(seg) : citeLink(seg.cite, topic)));
  }

  function renderAnswer(topic) {
    const p = $('answer-text');
    clear(p);
    appendSegments(p, topic.answer[state.mode], topic);
    const steps = $('steps');
    clear(steps);
    topic.steps.forEach((s) => steps.append(el('li', null, s)));
    $('mode-plain').setAttribute('aria-pressed', String(state.mode === 'plain'));
    $('mode-legal').setAttribute('aria-pressed', String(state.mode === 'legal'));
    document.querySelectorAll('[data-fb]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  }

  function renderFilters(topic) {
    const box = $('type-filters');
    clear(box);
    const present = ['all'].concat(Object.keys(TYPE_LABELS).filter((k) => k !== 'all' && topic.sources.some((id) => SOURCES[id].type === k)));
    present.forEach((k) => {
      box.append(el('button', {
        type: 'button', 'aria-pressed': String(state.type === k),
        onclick: () => { state.type = k; renderFilters(topic); renderSources(topic); }
      }, TYPE_LABELS[k]));
    });
  }

  function citedIds(topic) {
    const ids = new Set();
    ['plain', 'legal'].forEach((m) => topic.answer[m].forEach((s) => { if (typeof s !== 'string') ids.add(s.cite); }));
    return ids;
  }

  function renderSources(topic) {
    const list = $('source-list');
    clear(list);
    const used = citedIds(topic);
    const items = topic.sources.filter((id) => state.type === 'all' || SOURCES[id].type === state.type);
    $('sources-count').textContent = items.length + (items.length === 1 ? ' source' : ' sources');
    items.forEach((id) => {
      const s = SOURCES[id];
      const n = topic.sources.indexOf(id) + 1;
      const btn = el('button', { type: 'button', class: 'btn btn-ghost' }, 'Read key passage');
      btn.addEventListener('click', () => openReader(id, btn));
      list.append(el('li', { class: 'source' + (state.readerId === id ? ' is-active' : ''), id: 'src-' + id, 'data-id': id },
        el('div', { class: 'tags' },
          el('span', { class: 'tag ' + s.type }, s.label),
          el('span', { class: 'tag' }, s.jur),
          el('span', { class: 'small' }, s.cite),
          el('span', { class: 'tag used' }, used.has(id) ? 'Source ' + n + ' · used in answer' : 'Source ' + n + ' · related')
        ),
        el('h3', null, s.title),
        el('p', { class: 'snippet' }, s.snippet),
        el('div', { class: 'source-actions' }, btn)
      ));
    });
  }

  /* ---------- Source reader (split view) ---------- */
  function openReader(id, opener) {
    state.readerId = id;
    state.readerOpener = opener || null;
    renderReader();
    $('reader').hidden = false;
    $('scrim').hidden = false;
    document.querySelector('.layout').classList.add('reader-open');
    $('reader').focus();
    markActiveSource();
  }
  function closeReader(restoreFocus) {
    if ($('reader').hidden) return;
    $('reader').hidden = true;
    $('scrim').hidden = true;
    document.querySelector('.layout').classList.remove('reader-open');
    state.readerId = null;
    markActiveSource();
    const opener = state.readerOpener;
    state.readerOpener = null;
    if (restoreFocus !== false && opener && document.contains(opener)) opener.focus();
  }
  function markActiveSource() {
    document.querySelectorAll('.source').forEach((li) => li.classList.toggle('is-active', li.getAttribute('data-id') === state.readerId));
  }
  function renderReader() {
    const topic = state.topic;
    const id = state.readerId;
    if (!topic || !id) return;
    const s = SOURCES[id];
    const i = topic.sources.indexOf(id);
    $('reader-pos').textContent = 'Source ' + (i + 1) + ' of ' + topic.sources.length;
    const tags = $('reader-tags');
    clear(tags);
    tags.append(el('span', { class: 'tag ' + s.type }, s.label), el('span', { class: 'tag' }, s.jur), el('span', { class: 'small' }, s.cite));
    $('reader-title').textContent = s.title;
    $('reader-why').textContent = s.why;
    const quote = $('reader-passage');
    clear(quote);
    s.passage.forEach((part) => quote.append(typeof part === 'string' ? document.createTextNode(part) : el('mark', null, part.mark)));
    $('reader-prev').disabled = i === 0;
    $('reader-next').disabled = i === topic.sources.length - 1;
  }
  function stepReader(delta) {
    const topic = state.topic;
    const i = topic.sources.indexOf(state.readerId) + delta;
    if (i < 0 || i >= topic.sources.length) return;
    state.readerId = topic.sources[i];
    renderReader();
    markActiveSource();
    $('reader').scrollTop = 0;
  }

  /* ---------- Follow-up questions ---------- */
  function renderFollowChips(topic) {
    const box = $('follow-chips');
    clear(box);
    topic.followups.forEach((f) => box.append(el('button', { type: 'button', class: 'chip', onclick: () => askFollow(f.q) }, f.q)));
  }
  function askFollow(text) {
    const q = text.trim();
    const topic = state.topic;
    if (!q || !topic) return;
    const thread = $('thread');
    thread.append(el('div', { class: 'msg user' }, el('p', null, q)));
    const typing = el('div', { class: 'msg bot typing' }, 'Looking through the sources…');
    thread.append(typing);
    setTimeout(() => {
      let best = null;
      let bestScore = 0;
      topic.followups.forEach((f) => {
        const s = (f.q.toLowerCase() === q.toLowerCase() ? 99 : 0) + score(f.kw, q);
        if (s > bestScore) { best = f; bestScore = s; }
      });
      const body = el('p');
      if (best) appendSegments(body, best.a, topic);
      else {
        body.append('I can’t answer that from the sources for this topic. Try one of the suggested questions, or ');
        body.append(el('a', { href: 'https://www.lawaccess.nsw.gov.au', target: '_blank', rel: 'noopener' }, 'find free legal help (Law Access NSW)'));
        body.append('.');
      }
      const badge = el('span', { class: 'badge' }, 'AI-assisted');
      typing.replaceWith(el('div', { class: 'msg bot' }, badge, body));
    }, 600);
  }

  /* ---------- Jurisdiction ---------- */
  function fillJurisdictions() {
    const sel = $('jur-select');
    clear(sel);
    JURISDICTIONS.forEach((j) => {
      const o = el('option', { value: j.v }, j.available ? j.label : j.label + ' (coming soon)');
      if (!j.available) o.disabled = true;
      sel.append(o);
    });
    sel.value = state.jur;
  }
  function openJur() {
    closeGuide();
    $('jur-select').value = state.jur;
    $('jur-panel').hidden = false;
    $('jur-open').setAttribute('aria-expanded', 'true');
    $('jur-select').focus();
  }
  function closeJur() {
    if ($('jur-panel').hidden) return;
    $('jur-panel').hidden = true;
    $('jur-open').setAttribute('aria-expanded', 'false');
  }
  function applyJur() {
    state.jur = $('jur-select').value;
    $('jur-name').textContent = jurLabel();
    closeJur();
    $('jur-open').focus();
    say('Showing law for ' + jurLabel() + '.');
  }

  /* ---------- Guided flow ---------- */
  function visibleSteps() { return FLOW.filter((s) => !s.when || s.when(state.flow.answers)); }
  function openGuide() {
    state.flow = { open: true, step: 0, answers: {} };
    closeJur();
    $('guide').hidden = false;
    $('guide-open').setAttribute('aria-expanded', 'true');
    renderGuide();
    const first = document.querySelector('#guide-options input:checked') || document.querySelector('#guide-options input');
    if (first) first.focus();
  }
  function closeGuide() {
    if ($('guide').hidden) return;
    state.flow.open = false;
    $('guide').hidden = true;
    $('guide-open').setAttribute('aria-expanded', 'false');
  }
  function renderGuide() {
    const steps = visibleSteps();
    const step = steps[state.flow.step];
    $('guide-step').textContent = 'Step ' + (state.flow.step + 1);
    $('guide-title').textContent = step.title;
    $('guide-error').hidden = true;
    const box = $('guide-options');
    clear(box);
    step.options.forEach((o) => {
      const input = el('input', { type: 'radio', name: 'opt', value: o.v });
      if (o.disabled) input.disabled = true;
      if (state.flow.answers[step.id] === o.v) input.checked = true;
      input.addEventListener('change', () => { state.flow.answers[step.id] = o.v; $('guide-error').hidden = true; updateNextLabel(); });
      box.append(el('label', { class: 'opt' + (o.disabled ? ' is-disabled' : '') }, input, el('span', null, o.label), o.hint ? el('span', { class: 'hint' }, o.hint) : null));
    });
    updateNextLabel();
    $('guide-back').disabled = state.flow.step === 0;
  }
  function updateNextLabel() {
    const steps = visibleSteps();
    const step = steps[state.flow.step];
    const picked = state.flow.answers[step.id];
    const last = state.flow.step === steps.length - 1 && !(step.id === 'issue' && !picked);
    $('guide-next').textContent = last ? 'Show my answer' : 'Next';
  }
  function guideNext() {
    const steps = visibleSteps();
    const step = steps[state.flow.step];
    const picked = state.flow.answers[step.id];
    if (!picked) { $('guide-error').hidden = false; return; }
    const upcoming = visibleSteps();
    if (state.flow.step < upcoming.length - 1) {
      state.flow.step += 1;
      renderGuide();
      const next = document.querySelector('#guide-options input:checked') || document.querySelector('#guide-options input');
      if (next) next.focus();
      return;
    }
    const a = state.flow.answers;
    const topicId = a.issue === 'leave' ? a.leave : a.issue;
    const topic = TOPIC_BY_ID[topicId];
    if (topic) runSearch(topic.question, topic.id, { focus: true });
  }
  function guideBack() {
    if (state.flow.step === 0) return;
    state.flow.step -= 1;
    renderGuide();
  }

  /* ---------- Wire up ---------- */
  function SOURCES_HAVE(topic, kind) { return topic.sources.some((id) => SOURCES[id].type === kind); }
  function fillChips(container) {
    TOPICS.forEach((t) => container.append(el('button', { type: 'button', class: 'chip', onclick: () => runSearch(t.question, t.id) }, t.question)));
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    applySize(currentSize());
    $('theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      store.set('pl-theme', next);
    });
    $('size-down').addEventListener('click', () => { const s = applySize(currentSize() - 1); store.set('pl-size', String(s)); say('Text size ' + SIZE_NAMES[s] + '.'); });
    $('size-up').addEventListener('click', () => { const s = applySize(currentSize() + 1); store.set('pl-size', String(s)); say('Text size ' + SIZE_NAMES[s] + '.'); });

    fillChips($('suggestions'));
    fillChips($('empty-suggestions'));

    $('search-form').addEventListener('submit', (e) => { e.preventDefault(); runSearch($('q').value); });
    $('mode-plain').addEventListener('click', () => { state.mode = 'plain'; if (state.topic) renderAnswer(state.topic); });
    $('mode-legal').addEventListener('click', () => { state.mode = 'legal'; if (state.topic) renderAnswer(state.topic); });
    document.querySelectorAll('[data-fb]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-fb]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      say('Thanks, your feedback (' + b.getAttribute('data-fb') + ') was noted.');
    }));

    $('follow-form').addEventListener('submit', (e) => { e.preventDefault(); const v = $('fq').value; $('fq').value = ''; askFollow(v); });

    fillJurisdictions();
    $('jur-open').addEventListener('click', () => { if ($('jur-panel').hidden) openJur(); else { closeJur(); } });
    $('jur-form').addEventListener('submit', (e) => { e.preventDefault(); applyJur(); });
    $('jur-cancel').addEventListener('click', () => { closeJur(); $('jur-open').focus(); });

    $('nav-topics').addEventListener('click', (e) => {
      e.preventDefault();
      const first = document.querySelector('#suggestions .chip');
      $('topics').scrollIntoView({ block: 'center' });
      if (first) first.focus({ preventScroll: true });
    });
    document.querySelectorAll('[data-filter]').forEach((link) => link.addEventListener('click', (e) => {
      e.preventDefault();
      const kind = link.getAttribute('data-filter');
      if (state.topic) {
        state.type = SOURCES_HAVE(state.topic, kind) ? kind : 'all';
        renderFilters(state.topic);
        renderSources(state.topic);
        say(state.type === 'all' ? 'No ' + TYPE_LABELS[kind].toLowerCase() + ' for this topic. Showing all sources.' : 'Showing ' + TYPE_LABELS[kind].toLowerCase() + ' only.');
      }
      $('sources-section').scrollIntoView({ block: 'start' });
    }));

    $('guide-open').addEventListener('click', () => { if ($('guide').hidden) openGuide(); else closeGuide(); });
    $('guide-form').addEventListener('submit', (e) => { e.preventDefault(); guideNext(); });
    $('guide-back').addEventListener('click', guideBack);
    $('guide-cancel').addEventListener('click', () => { closeGuide(); $('guide-open').focus(); });

    $('reader-close').addEventListener('click', () => closeReader(true));
    $('scrim').addEventListener('click', () => closeReader(true));
    $('reader-prev').addEventListener('click', () => stepReader(-1));
    $('reader-next').addEventListener('click', () => stepReader(1));
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!$('reader').hidden) closeReader(true);
      else if (!$('jur-panel').hidden) { closeJur(); $('jur-open').focus(); }
      else if (!$('guide').hidden) { closeGuide(); $('guide-open').focus(); }
    });

    state.topic = findTopic($('q').value);
    render();
    if (state.topic) say('Showing ' + state.topic.sources.length + ' sources for ' + jurLabel() + '.');
  });
})();
