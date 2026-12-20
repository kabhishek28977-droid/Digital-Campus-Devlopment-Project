'use strict';

/* Academic resources: grouped by subject, with search and type filter. */

const resourceSearch = $('#resource-search');
const resourceType = $('#resource-type');
const resourceList = $('#resource-list');

function renderResources() {
  const query = resourceSearch.value.trim().toLowerCase();
  const type = resourceType.value;

  const results = RESOURCES.filter((r) =>
    (type === 'all' || r.type === type) &&
    `${r.subject} ${r.code} ${r.type}`.toLowerCase().includes(query)
  );

  const bySubject = results.reduce((groups, r) => {
    (groups[r.subject] ||= []).push(r);
    return groups;
  }, {});

  const html = Object.entries(bySubject).map(([subject, items]) => `
    <section class="card">
      <h3>${subject}</h3>
      <p class="small muted">Code ${items[0].code} · Semester ${items[0].semester} · ${items[0].branch}</p>
      <div class="cards">${items.map(resourceRow).join('')}</div>
    </section>`).join('');

  resourceList.innerHTML = html || '<p class="empty">No resources found. Clear the filters to see everything.</p>';
}

resourceSearch.addEventListener('input', renderResources);
resourceType.addEventListener('change', renderResources);
renderResources();
