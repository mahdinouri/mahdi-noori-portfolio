# Mahdi Noori — Personal Portfolio (v2)

A responsive, static personal portfolio. No framework or build step is required.

## Included
- Responsive single-page portfolio with About, expertise, projects, experience, research, education, tech stack, contact, and updates sections
- Light/dark theme with local persistence
- Mobile navigation and scroll/reveal effects
- Project category filters
- Live public GitHub repositories from GitHub API (configured for mahdinouri)
- Downloadable PDF CV (starter draft; review and personalize before sharing)
- Contact form integration placeholder (Formspree)
- SEO metadata, Open Graph/Twitter tags, Person JSON-LD, sitemap, robots.txt
- PWA manifest and basic offline cache/service worker
- Privacy page and 404 page
- Optional privacy-friendly Plausible analytics (disabled by default)

## Personalize before publishing
1. Edit `config.js`: your email and LinkedIn URL (already configured), Formspree endpoint, final website URL, and optionally Plausible domain.
2. Replace `YOUR_DOMAIN` in `index.html`, `robots.txt`, and `sitemap.xml` with your real domain.
3. Review the project cards and repository URLs. The portfolio currently includes sample project descriptions; only keep claims and links that accurately represent published work.
4. Update `assets/mahdi-noori-cv.pdf` with verified dates, contact information, project details, publications, and outcomes.
5. Add real publications, ORCID/Google Scholar links, and any additional social profile links when ready.

## Run locally
Open `index.html` directly in a browser. For service worker/PWA behavior, serve the folder using a local HTTP server, e.g. `python -m http.server 8000`, then open `http://localhost:8000`.

## Deploy
Upload this folder to GitHub Pages, Netlify, or Vercel as a static site. No backend is included. Contact form delivery requires an external Formspree endpoint.

## Files
- `index.html` — main page
- `styles.css` — styles and responsive layout
- `script.js` — interactions and GitHub API (configured for mahdinouri) feed
- `config.js` — personal configuration
- `assets/mahdi-noori-cv.pdf` — starter resume PDF
- `privacy.html`, `404.html` — supporting pages
- `sw.js`, `manifest.webmanifest` — basic PWA/offline support
