# Plan: refactor to static HTML

Status: proposed, not started.

## Goal

Replace React and Create React App with plain HTML, CSS and a little JavaScript, with no build step.
The design to convert is on the `design/final` branch (Dressing Room layout, vintage rose, pill navigation).
That gives the redesign cleanup and the refactor in one pass.

The only interactive part of that design is click-to-play video. The navigation, scrapbook and mirror
can all be HTML and CSS.

## Target layout

```
index.html
styles.css
main.js      # video click-to-play, about 10 lines
images/
CNAME        # julianne-reynolds.com
```

## Packages

Versions checked on the npm registry on 2026-12-29.

| Need | Package | Dependencies |
| --- | --- | --- |
| Lightweight YouTube embeds | `lite-youtube-embed` 0.4.0 | 0 |
| Click-to-zoom photos, if wanted again | `medium-zoom` 1.1.2 | 0 |
| Minifying, optional | `esbuild` 0.28.2 | 0 required (optional platform binary) |

- Local server: `python3 -m http.server`, no package needed.
- No site generator: there is only one page.

## Things to handle

- **Deploy:** publish the folder instead of running `npm run build`. The deploy workflow currently runs
  after the unit tests, so its trigger has to change.
- **Tests:** remove the Jest tests. Keep Playwright as the only dev dependency, for link and layout checks.
- **Images:** filenames will no longer change automatically, so a replaced photo may stay cached for a
  while. Resize large photos by hand.

## Before launch

- Add the real social profile links (currently placeholders).
- Confirm which of the two résumé files is current.
- Replace the browser-tab icon with one matching the new badge.
