'use strict';

/* Student dashboard: panel switching and widget data. */

const listItem = (title, meta) => `<li><span>${title}</span><span class="muted">${meta}</span></li>`;

$('#dash-announcements').innerHTML = NOTICES.slice(0, 3).map((n) => listItem(n.title, formatDate(n.date))).join('');
$('#dash-events').innerHTML = EVENTS.slice(0, 3).map((e) => listItem(e.name, formatDate(e.date))).join('');
$('#dash-materials').innerHTML = RESOURCES.filter((r) => r.branch === 'CSE').map(resourceRow).join('');
$('#dash-notices').innerHTML = NOTICES.slice(0, 4).map(noticeCard).join('');
$('#dash-all-events').innerHTML = EVENTS.map(eventCard).join('');

const panels = $$('.panel');
const sideButtons = $$('.side-nav [data-panel]');

function showPanel(name) {
  if (!$(`#panel-${name}`)) name = 'overview';
  panels.forEach((panel) => (panel.hidden = panel.id !== `panel-${name}`));
  sideButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.panel === name));
  try { history.replaceState(null, '', `#${name}`); } catch (e) { /* ignore on restricted origins */ }
  animateBars();
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-panel]');
  if (trigger) showPanel(trigger.dataset.panel);
});

showPanel(location.hash.slice(1) || 'overview');
