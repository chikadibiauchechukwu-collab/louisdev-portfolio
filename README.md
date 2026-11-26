<<<<<<< HEAD
# Louis Dev portfolio

React + TypeScript + Vite + Tailwind CSS v4 + Motion + Lucide React.

    npm install
    npm run dev      # local dev server
    npm run build    # type-check and production build (deploys as-is to Vercel)

## Update content
Everything editable is in `src/data/content.ts`:
- `cv`: the CV PDF lives at `public/Anyanwu-Chikadibia-Uchechukwu-CV.pdf`. To update your CV, replace that file (keep the name) or change `cv.url` / `cv.fileName`. The CV details shown in About come from the same object.
- `featuredShorts` (in `src/data/videos.ts`): the four Viscerion Labs Shorts, by video ID. Add an optional exact `title` per Short only if you want it shown.
- `projects`, `services`, `journey`, `stack`: plain arrays.

The contact form opens the visitor's email app (no backend). Swap in Formspree or Resend later if you want direct delivery.

## Themes
Light and dark share one set of color tokens in `src/index.css` (`@theme` for dark, `:root[data-theme="light"]` overrides).
Change a color there and both themes update. The choice is saved in localStorage (`louisdev-theme`), falls back to the
OS setting, and an inline script in `index.html` applies it before first paint.

## Featured videos (Creative Lab)
Four vertical (9:16) cards built from the IDs in `featuredShorts`. Thumbnails load from `img.youtube.com/vi/<id>/hqdefault.jpg`
and each card opens `youtube.com/shorts/<id>` in a new tab. Without a verified `title`, cards read "Featured Short 01" to "04";
no view counts or dates are shown. (`npm run videos` and `videos.generated.json` are no longer used by this section.)

## Appearance
Visitors can choose Light / Dark / System, one of five accents (Royal Violet, Electric Blue, Emerald, Rose, Amber) and a
High-contrast option from the palette button in the header. Tokens live in `src/index.css`; state in `src/lib/preferences.ts`.
Keys saved in localStorage: `louisdev-theme`, `louisdev-accent`, `louisdev-contrast`.

## 404 page
`vercel.json` rewrites unknown paths to the app, which shows the branded 404 page.
=======
# louisdev-portfolio
My personal frontend developer portfolio.
>>>>>>> ea142bbee3bffda6a3716ac0a1ab5b859d28fa06
