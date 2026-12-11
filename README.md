# 5 Star Constructions — Website

React + Vite + Bootstrap 5 site with pages: Home (`/`), About Us (`/about`), Services (`/services`),
Gallery (`/gallery`), FAQ (`/faq`) and Contact Us (`/contact`).

## Run

```bash
npm install
npm run dev      # development server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # serve the production build
```

`dev` and `build` first run `npm run images`, which makes optimized WebP copies of the photos
(originals are never changed; unchanged photos are skipped).

## Where things live

- `src/data/content.js` — all text, which photo goes where, **contact details (currently dummy data)**,
  menu links and the `grayscalePhotos` switch
- `src/data/gallery.js` — gallery categories and photo captions
- `src/pages/` — one file per page
- `src/components/` — header, footer, page sections, contact form, lightbox
- `src/index.css` — brand colours, typography and section styles (on top of Bootstrap)
- `scripts/optimize-images.mjs` — photo optimizer

## Photos

| Put originals in          | Optimized copies go to | Used by |
| ------------------------- | ---------------------- | ------- |
| `images-src/*.png / .jpg` | `public/img/home/`     | Home page (choose spots in `content.js`) |
| `images-src/gallery/`     | `public/img/gallery/`  | Gallery page (picked up automatically) |
| `images-src/logo.png`     | `public/img/logo.webp` | Header & footer |

Originals stay in `images-src/` (outside `public/`), so only the optimized WebP files are copied
into `dist/` on build. Deleting an original also deletes its WebP copies on the next run.

**Add a gallery photo:** drop it into `images-src/gallery/` and restart `npm run dev`.
To give it a caption and category, add its file name to `src/data/gallery.js`
(otherwise it shows under "All" as "Project photo").

## Contact form

The form on the Contact page (`src/components/ContactForm.jsx`) validates input and shows a
thank-you message, but does not send data anywhere yet. Connect `handleSubmit` to Formspree,
EmailJS or your own API. "Request this service" buttons link to `/contact?service=...`, which
preselects the service in the form.

## Deploying

Pages live at paths like `/gallery` and `/contact`, so the host must serve `index.html` for unknown paths
(SPA fallback). Netlify: add `public/_redirects` with `/* /index.html 200`.
Vercel: works out of the box for Vite. Apache: use an `.htaccess` rewrite to `index.html`.
