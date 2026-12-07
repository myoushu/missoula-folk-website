# Missoula Folklore Society: website redesign prototype

A modernized, mobile-friendly redesign of [missoulafolk.org](https://www.missoulafolk.org/), styled after the society's magpie & fiddle banner.

Live preview: https://myoushu.github.io/missoula-folk-website/

Plain HTML, CSS and JavaScript. No build step, no frameworks.

## Pages
| Page | File |
| --- | --- |
| Home | `index.html` |
| Calendar | `calendar.html` |
| Why contra dance? | `why-contra.html` |
| English country dance & classes | `english-country.html` |
| Summer dances at Lubrecht | `summer-dances.html` |
| Music sessions | `sessions.html` |
| Dance FAQ | `faq.html` |
| Bear Hug Mountain Festival | `bearhug.html` |
| Photos | `photos.html` |
| Videos | `videos.html` |
| Membership | `membership.html` |
| Contact | `contact.html` |

## Common updates

**Add or change a dance:** edit `events.js`. The homepage ("Next dance" + upcoming list), the Calendar page and the English Country page all read from it. Past events hide automatically.

**Feature something on the homepage (Spotlight):** edit `MFS_SPOTLIGHT` at the top of `events.js`. Give it a title, a sentence or two, a YouTube ID (or an image), and `from` / `until` dates. It appears below "Upcoming dances" and disappears by itself after the `until` date. Only one spotlight shows at a time, so dance times always stay at the top of the page.

**Change the menu or footer:** edit `partials/header.html` or `partials/footer.html`, then run:

```
python3 tools/sync_partials.py
```

That copies them into every page (between the `<!-- @header -->` / `<!-- @footer -->` markers) and highlights the current page in the menu.

**Add a video:** copy a `<article class="video-card">` block in `videos.html` and change the YouTube ID in `data-id`.

**Add a photo:** put a large version in `assets/img/photos/` and a ~640px version in `assets/img/photos/thumbs/`, then copy an `<a>` line in `photos.html`.

## Preview mode (keep it out of Google)
Every page has `<meta name="robots" content="noindex, nofollow">` near the top so search engines don't list this preview in place of missoulafolk.org. **New pages need this line too.** When the site moves to the real domain, remove it from every page.

## Files
- `styles.css`: all styles (colors come from the banner art)
- `script.js`: menus, event rendering, filters, photo lightbox, click-to-play videos, FAQ search
- `events.js`: the event list
- `assets/`: banner art and photos

## Preview locally
Open `index.html` in a browser.
