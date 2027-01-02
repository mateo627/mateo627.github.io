'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const scores = JSON.parse(one('#scores').textContent);
  const modes = all('[data-mode]');
  const filters = all('[data-filter]');
  const projects = all('.projects li');
  const scene = one('.scene'), run = one('#run'), prediction = one('#prediction');
  const more = one('#more'), search = one('#search');
  const normalized = text => text.toLocaleLowerCase('en-US').normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  const names = projects.map(item => normalized(item.textContent));
  const maxRows = 6;
  let mode = 0, category = 'all', expanded = false;

  function replay() {
    const score = scores[Number(run.value)][mode];
    const moves = score > 0.5;
    scene.dataset.state = String(mode);
    scene.classList.toggle('is-moving', moves);
    const decision = moves ? 'Moves to tile 3' : 'Stays on tile 2';
    prediction.querySelector('b').textContent = decision;
    prediction.querySelector('span').textContent = 'Score ' + score.toFixed(3).replace('-', '−');
    for (const button of modes) button.setAttribute('aria-pressed', String(Number(button.dataset.mode) === mode));
  }

  const share = one('#share-view');
  const local = location.protocol === 'file:';
  let copiedTimer;
  function address() {
    const params = new URLSearchParams({projects: category});
    const term = search.value.trim();
    if (term) params.set('q', term);
    if (expanded) params.set('show', 'all');
    return '#' + params.toString();
  }

  function restoreView() {
    const hash = location.hash;
    if (hash && hash !== '#open-source' && !hash.startsWith('#projects=')) return;
    const params = new URLSearchParams(hash.slice(1));
    const from = params.get('projects');
    category = filters.some(b => b.dataset.filter === from) ? from : 'all';
    search.value = (params.get('q') || '').slice(0, search.maxLength);
    expanded = category === 'all' && !search.value.trim() && params.get('show') === 'all';
    updateProjects();
    if (hash.startsWith('#projects=')) one('#open-source').scrollIntoView({behavior: 'instant'});
  }

  // Only explicit sharing includes a typed search. Fragments stay in the browser.
  function rememberCategory(push) {
    const hash = category === 'all' ? '#open-source' : '#projects=' + category;
    if (location.hash === hash) return;
    try {
      if (push) history.pushState(null, '', hash);
      else if (location.hash.startsWith('#projects=')) history.replaceState(null, '', hash);
    } catch { /* Local preview environments can disable history. */ }
  }

  share.addEventListener('click', async () => {
    const view = address();
    if (local) {
      location.hash = view;
      return;
    }
    const link = new URL(location.pathname + view, location.origin).href;
    try {
      await navigator.clipboard.writeText(link);
      if (address() !== view) return;
      share.textContent = 'Link copied';
      one('#share-status').textContent = 'Project view link copied.';
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(() => { share.textContent = 'Copy view link'; }, 2500);
    } catch {
      if (address() !== view) return;
      one('#project-address').hidden = false;
      one('#view-url').value = link;
      one('#view-url').focus();
      one('#view-url').select();
    }
  });

  function updateProjects() {
    const terms = normalized(search.value.trim()).split(/\s+/).filter(Boolean);
    const filtered = Boolean(terms.length) || category !== 'all';
    let matched = 0;
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    projects.forEach((item, index) => {
      const match = (category === 'all' || category === item.dataset.cat) && terms.every(term => names[index].includes(term));
      if (match) matched++;
      item.hidden = !match || (!filtered && !expanded && index >= maxRows);
    });
    clearTimeout(copiedTimer);
    one('.results-row').hidden = false;
    share.textContent = local ? 'Link to this view' : 'Copy view link';
    share.hidden = matched === 0;
    one('#project-address').hidden = true;
    one('#share-status').textContent = '';
    one('#clear').hidden = !filtered;
    const shown = filtered || expanded ? matched : Math.min(maxRows, matched);
    one('#found').textContent = 'Showing ' + shown + ' of ' + projects.length + ' projects';
    one('#empty').hidden = matched !== 0;
    more.hidden = filtered || projects.length <= maxRows;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? 'Show fewer projects' : 'Show all ' + projects.length + ' projects';
  }

  function keyNavigation(items) {
    items.forEach((button, i) => button.addEventListener('keydown', e => {
      const target = { ArrowRight: (i + 1) % items.length, ArrowLeft: (i + items.length - 1) % items.length, Home: 0, End: items.length - 1 }[e.key];
      if (target === undefined) return;
      e.preventDefault();
      items[target].focus();
      items[target].click();
    }));
  }
  modes.forEach(button => button.addEventListener('click', () => {
    mode = Number(button.dataset.mode);
    replay();
  }));
  run.addEventListener('change', replay);
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    expanded = false;
    rememberCategory(true);
    updateProjects();
  }));
  search.addEventListener('input', () => { expanded = false; rememberCategory(false); updateProjects(); });
  one('#clear').addEventListener('click', () => {
    search.value = '';
    category = 'all';
    expanded = false;
    rememberCategory(true);
    updateProjects();
    search.focus();
  });
  more.addEventListener('click', () => {
    expanded = !expanded;
    rememberCategory(false);
    updateProjects();
    if (expanded) projects[maxRows].querySelector('a').focus();
    else { filters[0].focus({preventScroll: true}); one('#open-source').scrollIntoView(); }
  });
  keyNavigation(modes);
  keyNavigation(filters);
  const baselines = all('[data-baseline]');
  if (baselines.length) {
    // Each filled row holds 25 questions. Keep the same scale for both baselines.
    function drawCount(selector, count) {
      const rows = Math.floor(count / 25) * 10;
      const rest = count % 25 * 10;
      const column = one(selector);
      column.querySelector('strong').textContent = count;
      column.querySelector('path').setAttribute('d', `M0 0H250V${rows}H${rest}v10H0Z`);
    }
    function compareReview(baseline) {
      const blind = baseline === 'blind';
      for (const button of baselines) {
        button.setAttribute('aria-pressed', String(button.dataset.baseline === baseline));
      }
      drawCount('.rsi-gain', blind ? 442 : 340);
      drawCount('.rsi-loss', blind ? 408 : 468);
      one('.rsi-result').textContent = blind
        ? 'EI3 got 7,125 right with its first answer visible and 7,091 with it hidden. The gain of 34 was inconclusive.'
        : 'EI3 got 7,125 right after review, down from 7,253 on its first pass.';
      one('#rsi-tracks').hash = 'pair=' + baseline + '%3Arevision&split=all&track=boolq_1000';
    }
    keyNavigation(baselines);
    baselines.forEach(button => button.addEventListener('click', () => compareReview(button.dataset.baseline)));
    compareReview('direct');
    one('.rsi-switch').hidden = false;
    one('.rsi-key').hidden = false;
  }
  replay();
  updateProjects();
  window.addEventListener('hashchange', restoreView);
  if (location.hash.startsWith('#projects=')) restoreView();
})();
