'use strict';

/* Gallery: category filter. Preview opens through the shared modal. */

const galleryGrid = $('#gallery-grid');

function renderGallery(category = 'all') {
  const items = GALLERY.filter((g) => category === 'all' || g.category === category);
  galleryGrid.innerHTML = items.map((g) => `
    <button class="tile" style="--hue:${galleryHue(g.id)}" data-action="gallery" data-id="${g.id}" aria-label="Preview ${g.title}">
      <span class="tile-icon" aria-hidden="true">${g.icon}</span>
      <span>${g.title}</span>
    </button>`).join('');
}

$('#gallery-filters').addEventListener('click', (event) => {
  const chip = event.target.closest('[data-category]');
  if (!chip) return;
  $$('#gallery-filters .chip-btn').forEach((btn) => {
    btn.classList.toggle('active', btn === chip);
    btn.setAttribute('aria-pressed', String(btn === chip));
  });
  renderGallery(chip.dataset.category);
});

renderGallery();
