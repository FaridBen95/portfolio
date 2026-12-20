# Portfolio

Farid Benabdallah's portfolio: a static site (plain HTML and CSS, no build step) on Firebase Hosting at https://farid-benabdallah.web.app/.

- `public/`: the site. `public/index.html` and `public/styles.css`.
- CV: the source is in Farid's private notes (`resume-en.html`). `npm run cv` exports two PDFs (with photo for the UAE, without for elsewhere) and copies them into `public/`. The site links the photo version.
- Deploy: `npm run deploy` (Firebase CLI, project `farid-benabdallah`). Deploying works the same from a public or private repo.
- Font: Plus Jakarta Sans (SIL Open Font License), self-hosted in `public/fonts/`.
