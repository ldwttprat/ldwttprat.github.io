# lindseydewittprat.com

Personal site of Lindsey DeWitt Prat, PhD. Served by GitHub Pages from `main` at the custom domain in `CNAME`; a push to `main` publishes.

## Pages

- Plain HTML, one folder per page (`/bio/index.html` and so on), each with its own inline `<style>` for layout.
- Standard pages: home, `bio/`, `dewittcv/`, `povs/`, `academic-research/`, `speaking/`, `translation/`, `teaching/` (with eight course pages under it), `press/`, `media-kit/`, `gallery/`.
- Toh series: `i-ching/`, `mamori-honzon/`, `benzaiten/`. They share `mamori-honzon/style.css` and `assets/toh.css` and carry their own top bar.
- Other standalone pages: `deeply-human/`, `familiarity-paradox/`, `water-goddess/`.
- `press-1/` and `teaching/religion-pilgrimage-gender/` are redirects.

## Shared files

- `assets/site-theme.css` sets the palette and type of the standard pages (white paper, black ink, one vermilion, a black top bar), taken from the Toh series. Each standard page links it last, after its own `<style>`. The CV links it with `media="screen"` so its print rules stay as they are.
- `assets/site-header.css` and `assets/site-header.js` keep the top bar in place while scrolling.
- `assets/img/` holds images, including the `og-*.jpg` share images (1200 × 627). `assets/media-kit/` holds the downloadable portraits. `assets/docs/` holds PDFs.

## CV

- `dewittcv/index.html` is built from the CV Word file by `tools/build-cv.py`, which replaces the page body and section list. Change the Word file, then rebuild; edits made only in the HTML are lost on the next build.
- `assets/docs/LDPrat_CV.pdf` is printed from that page with its `@media print` rules.

## Archive

- `content-archive/` is a raw HTML snapshot of the previous Squarespace site (July 2026), kept as a source. Every page in it carries a `noindex` tag.
