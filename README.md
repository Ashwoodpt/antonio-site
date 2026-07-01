# AS MEDIA — site

Static landing page for **AS MEDIA** (António Silva) — photography, promotions
and marketing for local businesses in Angola. Recovered from a single-file
bundle into plain, editable HTML/CSS/JS and deployed via GitHub Pages.

## Structure

```
docs/            ← published site (GitHub Pages serves this folder)
  index.html     ← page markup (inline styles preserved)
  style.css      ← globals + @font-face (self-hosted fonts)
  script.js      ← DOM wiring (video autoplay, scroll reveal, sound toggle, WhatsApp)
  logic.js       ← pure, unit-tested logic (WhatsApp message/URL, sound label)
  assets/        ← self-hosted fonts, hero.mp4, profile.png
tests/           ← Vitest + jsdom (not published)
```

The site is framework-free and needs no build step — the files in `docs/` are
served as-is.

## Editing

Open `docs/index.html` and edit directly. Copy, sections, phone number, and the
`wa.me` target are plain text. Behavior lives in `docs/script.js`; the WhatsApp
message composition and sound label live in `docs/logic.js`.

## Tests

```
npm install
npm test
```

Covers the WhatsApp message/URL building and the sound-toggle label (TDD), plus
guardrail assertions on the built page (carousel removed, founder name, handle,
portrait, no bundler leftovers). Visual/scroll behavior is intentionally not tested.

## Deploy

Pushed to `main`; GitHub Pages is configured to deploy from the `main` branch
`/docs` folder. Live at <https://ashwoodpt.github.io/antonio-site/>.
