'use strict';

/* Events page: category chips and keyword search. */

const eventSearch = $('#event-search');
const eventList = $('#event-list');
let activeCategory = 'all';

function renderEvents() {
  const query = eventSearch.value.trim().toLowerCase();
  const results = EVENTS.filter((e) =>
    (activeCategory === 'all' || e.category === activeCategory) &&
    `${e.name} ${e.description}`.toLowerCase().includes(query)
  );
  eventList.innerHTML = results.length
    ? results.map(eventCard).join('')
    : '<p class="empty">No events found. Try a different keyword or category.</p>';
}

$('#event-filters').addEventListener('click', (event) => {
  const chip = event.target.closest('[data-category]');
  if (!chip) return;
  activeCategory = chip.dataset.category;
  $$('#event-filters .chip-btn').forEach((btn) => {
    const isActive = btn === chip;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  renderEvents();
});

eventSearch.addEventListener('input', renderEvents);
renderEvents();
