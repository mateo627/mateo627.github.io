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
    one('#found').textContent = matched + (matched === 1 ? ' matching project' : ' matching projects');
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
    updateProjects();
  }));
  search.addEventListener('input', () => { expanded = false; updateProjects(); });
  one('#clear').addEventListener('click', () => {
    search.value = '';
    category = 'all';
    expanded = false;
    updateProjects();
    search.focus();
  });
  more.addEventListener('click', () => {
    expanded = !expanded;
    updateProjects();
    if (expanded) projects[maxRows].querySelector('a').focus();
    else { filters[0].focus({preventScroll: true}); one('#open-source').scrollIntoView(); }
  });
  keyNavigation(modes);
  keyNavigation(filters);
  replay();
  updateProjects();
})();
