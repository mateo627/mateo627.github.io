'use strict';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const scores = JSON.parse(one('#scores').textContent);
const projects = all('.projects li');
let mode = 0, category = 'all', expanded = false;

function updateExperiment() {
  const n = Number(one('#run').value);
  const score = scores[n][mode];
  const moves = score > 0.5;
  one('.scene').classList.toggle('moved', moves);
  const decision = (moves ? 'Moves to 3' : 'Stays at 2');
  const value = score.toLocaleString('en-US', {minimumFractionDigits:3, maximumFractionDigits:3});
  one('#prediction').textContent = decision + ' (' + value + ')';
  all('[data-mode]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.mode) === mode));
}
function updateProjects() {
  all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === category));
  const showAll = category !== 'all' || expanded;
  projects.forEach((li,i) => li.hidden = category === 'all' ? !showAll && i >= 6 : li.dataset.cat !== category);
  const button = one('#more');
  button.hidden = category !== 'all';
  button.setAttribute('aria-expanded', expanded);
  button.textContent = (expanded ? 'Show fewer' : 'Show all ' + projects.length + ' projects');
}
all('[data-mode]').forEach(b => b.addEventListener('click', () => {mode = Number(b.dataset.mode); updateExperiment()}));
one('#run').addEventListener('change',updateExperiment);
all('[data-filter]').forEach(b => b.addEventListener('click', () => {
  category = b.dataset.filter; expanded = false; updateProjects();
}));
one('#more').addEventListener('click', () => {
  expanded = !expanded;
  updateProjects();
  if (expanded) projects[6].querySelector('a').focus();
  else one('#open-source').scrollIntoView();
});
updateExperiment();
updateProjects();
