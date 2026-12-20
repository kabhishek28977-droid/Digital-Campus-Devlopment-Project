'use strict';

/* Notice board: search by title, filter by category, clear. */

const noticeSearch = $('#notice-search');
const noticeCategory = $('#notice-category');
const noticeList = $('#notice-list');
const noticeCount = $('#notice-count');

function renderNotices() {
  const query = noticeSearch.value.trim().toLowerCase();
  const category = noticeCategory.value;

  const results = NOTICES.filter((n) =>
    n.title.toLowerCase().includes(query) && (category === 'all' || n.category === category)
  );

  noticeList.innerHTML = results.length
    ? results.map(noticeCard).join('')
    : '<p class="empty">No notices match your search. Clear the filters to see all notices.</p>';
  noticeCount.textContent = `${results.length} of ${NOTICES.length} notices`;
}

noticeSearch.addEventListener('input', renderNotices);
noticeCategory.addEventListener('change', renderNotices);
$('#notice-clear').addEventListener('click', () => {
  noticeSearch.value = '';
  noticeCategory.value = 'all';
  renderNotices();
});

renderNotices();
