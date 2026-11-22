# Website draft (German and French, static)

Plain HTML plus one CSS file. No build step, no JavaScript, no external requests (no web fonts, CDNs, analytics, embeds, cookies). System font stack.

## Structure
```
index.html            bilingual entry page (two links, no redirect)
css/style.css         the only stylesheet
de/  index, projekte, verein, mitmachen, kontakt (.html)
fr/  index, projets, association, participer, contact (.html)
dokumente/            statuten-de.pdf and statuts-fr.pdf (draft bylaws, copied here by tools/build-pdfs.sh)
IMAGERY.md            list of image slots
_preview/             four review screenshots (delete before deploying if you like)
```
All links are relative, so it works from the file system and at a domain root.

## Preview
Open `index.html` in a browser.

## Deploy
Copy the folder contents to any static host (web root). No server configuration is needed. Remove `_preview/` if not wanted.

## Tokens and TODOs
- Name and domain: the pages currently use the working name `Kapablo` and the domain `kapablo.ch` (registration in progress on 22 November 2026). Both appear as plain text (also in every `<title>` and in `kontakt@kapablo.ch`), so a different name or domain is a plain search and replace over all HTML files.
- `<!-- TODO: postal address -->` in `de/kontakt.html`, `fr/contact.html` (no street address published).
- Server logs: TODO comment and placeholder sentence in the privacy section of both contact pages; depends on the host.
- hreflang URLs are relative so the site works offline; make them absolute once the domain is registered (TODO comment in each `<head>`).
- Bylaws PDFs `dokumente/statuten-de.pdf`, `dokumente/statuts-fr.pdf` are the **draft** bylaws of 22 November 2026. Replace them with the adopted version after the founding assembly (`bash tools/build-pdfs.sh` from the project root copies fresh PDFs here).
- Status banner: one `<p class="status">` per page, marked with a comment. After the founding assembly edit or delete it (the rest of the copy does not mention the founding).
- News slot: section `#aktuelles` / `#actualites` on the home pages, currently "no news yet".
- Image placeholders: see IMAGERY.md.
- Copy decisions to confirm: formal address (Sie / vous); "Aktivmitgliedschaft" and "Gönnermitgliedschaft" for the two membership types; the German and French texts were written in parallel, not machine-translated.

## Accessibility decisions
- Target WCAG 2.2 AA. Landmarks (header, nav, main, footer), skip link, one h1 per page, h1 to h2 to h3 order, `lang` de-CH / fr-CH on each page (and on cross-language links), hreflang alternates, language switcher on every page pointing to the same page in the other language.
- Visible two-layer focus ring (3 px, 3:1 or better); `aria-current="page"` in the menu.
- Interactive targets at least 44 px high (buttons 48 px); inline links inside running text are exempt under WCAG 2.2 target size.
- Body 18 px, line height 1.7, paragraphs limited to 65ch, short paragraphs, no carousels or animation; smooth scrolling only without `prefers-reduced-motion`.
- Light and dark via `prefers-color-scheme`; forced-colors and print styles (nav hidden, link URLs printed).
- Menu is a wrapping list, no JavaScript needed. Layout uses rem and wraps, so 200% zoom (320 CSS px) does not scroll horizontally.
- Placeholders are `aria-hidden` and carry no information.

## How it was checked
Playwright (Chromium) over all 11 pages at 360 and 1280 px, light and dark: no horizontal scrolling (also at 320 px, equal to 200% zoom of 640), no requests other than file/data, exactly one h1, correct lang, all internal links resolve (except the PDFs to be added), language switches reciprocal and pointing to the other language, targets at least 44 px (outside running text). Contrast ratios were computed numerically (WCAG formula); see below. Screenshots were reviewed visually. Not done: a screen-reader run and a manual keyboard pass by a person; please do both before launch.

## Palette (contrast ratios)
Light: background #F4F8F7, surface #FFFFFF, text #12201E (15.7 on background), muted text #3F504D (7.9), link/accent #0A5C55 (7.3 on background, 7.9 on surface), white on accent (7.9), banner #F4C95D with #12201E (10.7), borders #5F7F7A (4.1 on background), focus #1D4ED8 (6.3).
Dark: background #0E1816, surface #15231F, text #E9F2F0 (15.9), muted #B4C6C2 (10.2), link/accent #7ED8CC (10.8), #0E1816 on accent (10.8), borders #6F918B (5.3), focus #9CC2FF (10.0).

## Roadmap note (out of scope now)
Later versions add a blog and community participation, to be based on Scuttlesaurus (https://github.com/retog/scuttlesaurus, the founder's Deno-based personal Nostr node with long-form articles and comments). The page-per-topic structure and the news slot are meant to migrate easily.

## Hosting

This repository is published with GitHub Pages from the `main` branch (root folder). The `CNAME` file sets the custom domain `kapablo.ch`; `.nojekyll` turns off Jekyll processing so the files are served as they are. To publish a change, commit to `main`.
