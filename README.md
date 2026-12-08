# Website draft (German and French, static)

Plain HTML and CSS, no build step, no external requests (no web fonts, CDNs, analytics, embeds, cookies). System font stack. Only the community features use JavaScript, served by the site itself.

## Structure
```
index.html            bilingual entry page (two links, no redirect)
css/style.css         the only stylesheet
de/  index, projekte, verein, mitreden, mitmachen, kontakt (.html)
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
- Name and domain: the pages currently use the working name `Kapablo` and the domain `kapablo.ch` (registered at hosttech on 22 November 2026). Both appear as plain text (also in every `<title>` and in `kontakt@kapablo.ch`), so a different name or domain is a plain search and replace over all HTML files.
- `<!-- TODO: postal address -->` in `de/kontakt.html`, `fr/contact.html` (no street address published).
- Server logs: TODO comment and placeholder sentence in the privacy section of both contact pages; depends on the host.
- hreflang URLs in each `<head>` are absolute (`https://kapablo.ch/...`); update them if the domain changes.
- Bylaws PDFs `dokumente/statuten-de.pdf`, `dokumente/statuts-fr.pdf` are the **draft** bylaws of 22 November 2026. Replace them with the adopted version after the founding assembly (`bash tools/build-pdfs.sh` from the project root copies fresh PDFs here).
- Status banner: one `<p class="status">` per page, marked with a comment. After the founding assembly edit or delete it (the rest of the copy does not mention the founding).
- News slot: section `#aktuelles` / `#actualites` on the home pages, currently "no news yet".
- Image placeholders: see IMAGERY.md.
- Copy decisions to confirm: informal address (du / tu, decided 2026-12-05, consistent in both languages); "Aktivmitgliedschaft" and "Gönnermitgliedschaft" for the two membership types; the German and French texts were written in parallel, not machine-translated.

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

## Community (Scuttlesaurus)
The site is served by a [Scuttlesaurus](https://github.com/retog/scuttlesaurus) node (`SITE_DIR`, see its `docs/SITES.md`) on the association's VPS. The node adds:
- `de/mitreden.html`, `fr/echanger.html` (menu: Mitreden / S’échanger): sign-in, join requests, the community discussion, who has posted (an ss-query over the community comments; the member list itself is never shown publicly) and (for moderators only) the moderation queue.
- The news slot on the home pages is `<ss-feed authors="owner">`: notes and articles published by the association's Nostr identity (the node's owner).
- `/scuttlesaurus.js` and `/scuttlesaurus.css` come from the node; `js/i18n.js` translates the library's English UI text into German and French; `css/community.css` styles it in the site palette.
- The built-in Nostr client (for the owner and moderators: settings, articles, member management) is at `/app/`.
- `de/mitmachen.html`, `fr/sengager.html` (menu: Mitmachen / S’engager): association membership, donations, code. Admission to the association: join the community first, then ask the board; meant to use a community role granted by moderators, like community membership.
- Old addresses (`gemeinschaft.html`, `communaute.html`, `participer.html`) are small redirect pages.
- "Member" (Mitglied / membre) is reserved for the association; the community speaks of being admitted (freigeschaltet / accès).

- `de/konto.html`, `fr/compte.html` (reached through the signed-in name in the header): edit the profile and back up or transfer a key kept in the browser, with warnings. Both lead into the built-in web client (`/app/p/<npub>` for "Edit profile", `/app/settings` for "Reveal secret key"), which is English-only.

Pages without community elements load no script at all.

## Hosting

The VPS keeps a checkout of this repository and the Scuttlesaurus node serves it as its site; Caddy in front of it handles TLS. A commit to `main` is pulled by the VPS every few minutes. (Before the move, the site was published with GitHub Pages; `CNAME` and `.nojekyll` are left over from that.)
