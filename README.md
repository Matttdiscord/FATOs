# FATOs Website

Official website for **FATOs**, an independent Minecraft mod studio. The site is
plain HTML, CSS and JavaScript with no build step and no runtime dependencies;
fonts and images are hosted locally.

English is the default language and Spanish is available from the header
switcher.

## Pages

- `index.html` — home
- `projects.html` — project list and comparison table
- `mods/aethertune.html` — AetherTune page
- `mods/motioncraft.html` — MotionCraft page
- `about.html`, `team.html`, `history.html` — studio pages
- `legal/terms.html`, `legal/privacy.html`, `legal/notice.html`, `legal/licenses.html` — legal pages

## Preview

Open `index.html` directly, or start a local server:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Project layout

```
index.html
projects.html
about.html
team.html
history.html
mods/
  aethertune.html
  motioncraft.html
legal/
  terms.html
  privacy.html
  notice.html
  licenses.html
assets/
  css/styles.css
  js/data.js
  js/i18n.js
  js/main.js
  fonts/
  img/
Logotipo-Fatos.png
MatttLogo.jpg
BriosLogo.jpg
RAMsLogo.jpg
```

The four logo files in the root are the original assets and are not used by the
pages.

## Content and translations

- **`assets/js/data.js`** — projects, team, links and download lists.
- **`assets/js/i18n.js`** — interface copy and legal texts in `en` and `es`.
- **`assets/js/main.js`** — language switcher, dynamic sections, navigation and lightbox.
- **`assets/css/styles.css`** — styles.

Every key added to one language in `i18n.js` should also be added to the other.
The selected language is stored in `localStorage` under `fatos-lang`, and
`?lang=es` or `?lang=en` overrides it. Static HTML elements are translated
through `data-i18n` and its variants (`data-i18n-html`, `data-i18n-aria`,
`data-i18n-title`, `data-i18n-alt`, `data-i18n-content`, `data-i18n-label`).

### Mod data

AetherTune figures were taken from the Modrinth API on 2026-12-15 (1,726
downloads, 5 followers, 21 version files). When they change, update
`downloads`, `followers`, `publishedVersions`, `firstPublished`, `updated`,
`latestVersion` and `syncedAt` in `data.js`.

MotionCraft's Modrinth page was not public on that date, so its entry has
`status: 'unavailable'`, `statusNote` set and null statistics. To publish it:

1. Check the final Modrinth URL and update `mods.motioncraft.modrinth`,
   `links.motioncraft` and the link in `legal/licenses.html` if the slug changed.
2. Set `status: 'available'` and `statusNote: null`.
3. Fill in `downloads`, `followers`, `publishedVersions`, `latestVersion`,
   `updated` and `firstPublished`.
4. Update `syncedAt`.

MotionCraft's source is at `https://github.com/Matttdiscord/motioncraft`. The
page's open-source section is built from `mods.motioncraft.github`,
`mods.motioncraft.openSource` and `mods.motioncraft.openSourceCode`.

### Support

Support is handled through the FATOs Discord server:
`https://discord.gg/9Kqh7qkwQQ`. The invite is stored in `links.discord`
(`data.js`) and linked from the footer, the home CTA, the download cards on mod
pages and the contact block of the legal pages. If the invite changes, update
`links.discord` and search the HTML files and `i18n.js` for the old URL.

### Discord link embed

Every page includes a `<script id="discord:component-embed" type="application/json">`
in its `<head>`. When someone shares a FATOs link in Discord, the link preview
is drawn from that payload (banner, logo, studio information and Web, Modrinth
and Discord buttons) using Discord Component Embeds. No bot or webhook is
involved, and Discord does not run the page's JavaScript for previews.

- Discord limits the payload to 3,000 bytes and 40 components, so keep the JSON
  compact.
- Media URLs in the payload must be absolute; the banner is
  `assets/img/brand/og-image.png` and the logo is
  `assets/img/brand/favicon-512.png`.
- The payload is the same on every page. If you change it, update all HTML
  files; the fallback Open Graph tags (`og:title`, `og:description`, `og:image`,
  `og:url`) on each page remain as static English metadata.
- Discord caches link previews for about 30 minutes. To test changes right away,
  share the URL with a new query string such as `?v=2`.
- On the live site, previews only work when the image URLs in the payload
  return 200 without redirects and the page is served as `text/html`.

### Direct downloads

Both mods have an empty `downloadsList: []`. Add entries like this when direct
files are available:

```js
downloadsList: [
  {
    label: 'AetherTune 1.1.0-26.4',
    mc: '26.4',
    loader: 'Fabric + NeoForge',
    file: 'aethertune-1.1.0-26.4.jar',
    size: '1.2 MB',
    url: 'https://example.com/aethertune.jar',
    primary: true,
    buttonLabel: 'Download for 26.4'
  }
]
```

Once the list has an item, the mod page shows a download table instead of the
placeholder notice. All fields except `url` are optional.

### Legal pages

The legal texts are under `legal` in `i18n.js`. Update `legal.common.updated`
when changing them. They cover the site as it works now: no accounts, forms,
analytics or cookies. If analytics, embeds or forms are added later, update the
Privacy Policy and Terms as well.

## Deployment

Everything is relative, so the folder works from a domain root, a subfolder,
Netlify or GitHub Pages. The public site is deployed at
`https://fatosweb.netlify.app/`. The absolute URLs used in link previews
(`og:url`, `og:image`, the Discord component embed payload and its buttons)
point to that domain; if the site moves, update them in all HTML files. For
GitHub Pages, push the contents of this folder to the repository and serve the
`main` branch from the root.

## Credits

- AetherTune and MotionCraft are released under the MIT licence.
- Bricolage Grotesque and Instrument Sans are licensed under the SIL Open Font
  License 1.1; the licence texts are in `assets/fonts/`.
- Interface icons are inline SVG in `assets/js/main.js`.
- Minecraft is a trademark of Mojang Synergies AB. FATOs is not affiliated with
  Mojang or Microsoft.
