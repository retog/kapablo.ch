# Image slots

## State (December 2026)

Rule: no photorealistic AI-generated people (they would need an AI disclosure when someone asks who they are). Illustrations are abstract or loosely sketched; Retinue and Dasher are shown concretely, by real screenshots.

| Slot | File | Kind |
|---|---|---|
| home-hero | `img/hero.webp` | abstract illustration, AI-generated (ComfyUI), decorative |
| home-card-retinue, projects-retinue | `img/retinue.webp` | real screenshot of the Retinue dashboard with a made-up demo thread |
| home-card-dasher | `img/dasher-abstrakt.webp` | abstract placeholder, AI-generated; to be replaced by a real Dasher screenshot |
| projects-dasher | (placeholder) | waits for a real Dasher screenshot |
| discussion pages | `img/gemeinschaft.webp` | ink-and-watercolour sketch, AI-generated, decorative |

## Original plan

All images are currently placeholders (CSS blocks or inline SVG, `aria-hidden`). Each slot is marked in the HTML with `<!-- IMAGE SLOT <id> -->`. When a real image replaces a placeholder, give it meaningful alt text (suggestions below), keep `width`/`height` attributes to avoid layout shift, serve it from a local `img/` folder, and supply a dark-mode-safe version (no transparent text on light background). No external image hosts.

| Slot id | Page (de and fr) | Position | Intended content | Size / aspect | Alt text |
|---|---|---|---|---|---|
| home-hero | Home | Right of the intro (below it on mobile) | Abstract illustration of Dasher-style nested letter boxes of different sizes; colours from the site palette (teal, amber, pale teal). Replaces inline SVG. | 600x220, about 2.7:1, SVG preferred | Decorative: `alt=""` |
| home-card-retinue | Home | Top of the Retinue card | Calm illustration or screenshot of the Retinue dashboard / an approval request | 16:9, min 960x540 | Short description of what the screenshot shows |
| home-card-dasher | Home | Top of the Dasher card | Screenshot of Dasher for Android while writing a word, letters at different sizes | 16:9, min 960x540 | Short description of what the screenshot shows |
| projects-retinue | Projects | Top of the Retinue section | Larger screenshot or diagram: Ara coordinating gateways (Signal, WhatsApp, Telegram, calendar) with an approval step | 16:9, min 1280x720 | Text alternative of the diagram, in both languages |
| projects-dasher | Projects | Top of the Dasher section | Screenshot of Dasher as keyboard in a messaging app, or short still sequence of steering through letters | 16:9, min 1280x720 | Text alternative, in both languages |
| (later) board-portraits | Association | Next to the board list | Only if the people agree; not planned now | 1:1, 400x400 | Name of the person |
| (later) social-card | all (meta og:image) | `<head>` | Wordmark on palette background | 1200x630 | n/a |
| (later) favicon | all | `<head>` | Replace the inline data-URI icon with `favicon.svg` plus 180x180 PNG | square | n/a |
