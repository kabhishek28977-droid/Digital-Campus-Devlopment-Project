 # Digital Campus – GEC Gopalganj (TechYug '26)

Frontend-only web portal built with **HTML5, CSS3, and vanilla JavaScript** (no frameworks) for Government Engineering College, Gopalganj (BEU).

- **Live Demo:** https://kabhishek28977-droid.github.io/Digital-Campus-Devlopment-Project/
- **Repository:** https://github.com/kabhishek28977-droid/Digital-Campus-Devlopment-Project

---

## Features

- Multi-page campus layout covering overview, notices, events, resources, gallery, dashboard, about, and contact.
- Modular frontend structure separating styles, sample data, UI helpers, and page scripts.
- Responsive design with zero build-tool overhead.

---

## Structure

- `index.html`, `about.html`, `dashboard.html`, `notices.html`, `events.html`, `resources.html`, `gallery.html`, `contact.html`
- `css/style.css` — design tokens, layout, components, responsive rules
- `js/data.js` — sample data (notices, events, resources, gallery)
- `js/ui.js` — shared helpers, card templates, modal, form validation, global actions
- `js/<page>.js` — logic for each page

---

## Run

Open `index.html` in a browser (or use any static server):

```bash
python -m http.server 5500
