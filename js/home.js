'use strict';

/* Home page: announcements, events, resources and countdown. */

$('#home-notices').innerHTML = NOTICES.slice(0, 3).map(noticeCard).join('');
$('#home-events').innerHTML = EVENTS.slice(0, 3).map(eventCard).join('');
$('#home-resources').innerHTML = RESOURCES.slice(0, 3).map((r) => `
  <a class="card card-hover" href="resources.html">
    <div class="meta"><span class="chip">${r.type}</span></div>
    <h3>${r.subject}</h3>
    <p class="small muted">${r.code} · Semester ${r.semester}</p>
  </a>`).join('');

/* Countdown to the first event */
const countdownEl = $('#countdown');
const target = new Date(`${EVENTS[0].date}T09:00:00`);

function updateCountdown() {
  const total = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const parts = [
    ['Days', Math.floor(total / 86400)],
    ['Hours', Math.floor((total % 86400) / 3600)],
    ['Minutes', Math.floor((total % 3600) / 60)],
    ['Seconds', total % 60]
  ];
  countdownEl.innerHTML = parts
    .map(([label, value]) => `<div><b>${String(value).padStart(2, '0')}</b><span>${label}</span></div>`)
    .join('');
}

updateCountdown();
setInterval(updateCountdown, 1000);
