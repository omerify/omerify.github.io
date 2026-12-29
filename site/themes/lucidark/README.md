# Lucidark

A calm, editorial, multilingual Hugo theme with light and dark modes, built for reading.
One stylesheet, one small vanilla script, no frameworks and no third-party requests.

Lucidark is used on blog.omerify.com and is not published as a separate project.

- **Version:** 2.5.3 (see `CHANGELOG.md`)
- **Requires:** Hugo 0.172.0 or newer (0.172.3+ recommended; Hugo 0.170+ ships a single unified binary with no separate extended edition)
- **License:** MIT (see `LICENSE`)

---

## Contents

1. [Design](#design)
2. [Installation](#installation)
3. [Required site configuration](#required-site-configuration)
4. [Parameters](#parameters)
5. [Front matter](#front-matter)
6. [Table of contents](#table-of-contents)
7. [Images](#images)
8. [Taxonomies and authors](#taxonomies-and-authors)
9. [Shortcodes](#shortcodes)
10. [SEO, feeds and metadata](#seo-feeds-and-metadata)
11. [Accessibility](#accessibility)
12. [Search](#search)
13. [Extension points](#extension-points)
14. [File structure](#file-structure)

---

## Design

- **Colors:** one neutral scale and a single accent (`#0369a1` in light mode, `#7cc4f0` in dark mode).
  1px hairlines instead of heavy borders, no decorative shadows. All text colors meet WCAG AA
  (4.5:1) in both modes.
- **Signature:** a solid vertical accent bar on the left of page titles, the one mark kept from the
  theme's earlier brutalist design.
- **Typography:** system sans-serif fonts (no font downloads). Article text is 18px with 1.75 line height
  in a 46rem column, about 70 characters per line. Headings are sentence case, weight 700.
- **Layout:** full-width header and footer bars with their inner elements aligned at 56rem (`--chrome-width`), framing a centered 46rem (`--content-width`) column for lists, pages and posts. On small screens (`<= 640px`), the header top row keeps only the brand logo, search button, and menu toggle, while language and theme selectors (with visible labels) sit in a hairline-separated preferences row inside the collapsible mobile drawer. On wide desktop screens (`80rem`, i.e. 1280px at default font size, and wider), posts with a table of contents place a sticky TOC in the right margin while keeping the article centered at 46rem.
- **Post list:** entries as rows separated by hairlines, with a 120px square thumbnail on the right.
- **Icons:** small monochrome inline SVG icons drawn for this theme (`_partials/icon.html`); no emoji
  and no icon font.
- **Dark mode:** accessible header dropdown (`Auto` / `Light` / `Dark`; relocated into the mobile menu drawer on small screens with a visible mode label) that follows the visitor's OS setting by default (including live OS changes in `Auto` mode), remembers manual `Light` or `Dark` overrides (`localStorage`), lets visitors return to `Auto`, never flashes the wrong theme, and still works without JavaScript.
- **Motion:** only short color and underline transitions; `prefers-reduced-motion` turns them off.

The look is defined in a single `:root` token block at the top of `assets/css/style.css` using CSS `color-scheme` and `light-dark()` (with an `@supports` light-mode fallback for older browsers).

---

## Installation

Copy the `lucidark` folder to `themes/lucidark` in the site and set:

```yaml
theme: "lucidark"
```

---

## Required site configuration

Hugo does not read these settings from a theme, so they must be in the site's `hugo.yaml`.

**Syntax highlighting and block images.** The theme colors Chroma's CSS classes for light and dark mode, and renders standalone titled images as `<figure>` / `<figcaption>` elements:

```yaml
markup:
  goldmark:
    parser:
      wrapStandAloneImageWithinParagraph: false
  highlight:
    noClasses: false
```

Without it Hugo writes a fixed palette as inline styles; the theme then shows code in plain theme
colors so it stays readable, but without token colors.

**Related posts.** Hugo's default related-content indices (`keywords`, `date`) don't match posts
that only use tags and categories:

```yaml
related:
  includeNewer: true
  threshold: 50
  toLower: true
  indices:
    - name: tags
      weight: 100
    - name: categories
      weight: 60
    - name: date
      weight: 10
```

**Taxonomies** used by the theme:

```yaml
taxonomies:
  category: categories
  tag: tags
  author: authors
```

**robots.txt.** Set `enableRobotsTXT: true` to use the theme's `robots.txt`.

**Multilingual configuration.** For each language under `languages`, set `label` (shown in the header language switcher; falls back to the language code) and `locale` (used for `hreflang`, `og:locale`, and RSS `<language>`; falls back to the language code). Set `direction: rtl` for right-to-left languages:

```yaml
languages:
  tr:
    label: "Türkçe"
    locale: "tr-TR"
    weight: 1
  en:
    label: "English"
    locale: "en-US"
    weight: 2
  # ar:
  #   label: "العربية"
  #   locale: "ar-SA"
  #   direction: "rtl"
  #   weight: 3
```

---

## Parameters

All under `params`. Parameter names are not case-sensitive (`DateFormat` and `dateFormat` are the same).

| Parameter | Values | Default | What it does |
|---|---|---|---|
| `description` | string | – | Home page meta description and social description. |
| `author` | string, or map with `name` | – | Author shown on posts without an `authors` term. |
| `startYear` | year | – | Footer shows `© startYear–current year`. |
| `images` | list of paths | – | Default social sharing image (first item, placed in `assets/`) for pages without their own. |
| `twitterSite` | string (`@handle`) | – | X/Twitter site account for `twitter:site` (falls back to the `X`/`Twitter` entry in `socialIcons`). |
| `dateFormat` | Go layout or `:date_long` etc. | `2006-01-02` | Date format. Month and day names follow the page language. |
| `logo` | path | – | Logo in `assets/` next to the site title in the header (44px high on desktop, 36px on mobile; oversized raster assets are automatically resized to 132px for 3× Retina with intrinsic `width`/`height`). |
| `favicon` | path (`.ico`, `.png`, `.svg`, `.webp`) | – | Favicon; the MIME type is set from the extension. |
| `apple_touch_icon` | path | – | Apple touch icon. |
| `summaryLength` | number | `160` | Max characters of the summary in post lists. Front matter `description` is used first. |
| `ShowCategories` | bool | `true` | Category in post lists and post headers. |
| `ShowCopyLink` | bool | `true` | Copy-page-link share section under posts. |
| `showtoc` | bool | `true` | Master switch for the table of contents; each post opts in with `toc: true`. |
| `mainSections` | list | `["posts"]` | Sections treated as posts: home page list, RSS feed, post meta, related posts, prev/next. |
| `defaultTheme` | `auto`, `light`, `dark` | `auto` | Starting theme. `auto` follows the OS setting. |
| `noindex` | bool | `false` | Adds `<meta name="robots" content="noindex, nofollow">` to every page (front matter `noindex: true` on a single page adds `noindex, follow`). |
| `privacyPage` | content path | – | Page linked from the notice under click-to-load YouTube/Vimeo embeds, e.g. `"/pages/privacy"`. |
| `rssFullContent` | bool | `false` | Includes the full HTML article body in RSS items via `<content:encoded>`. |
| `socialIcons` | list of `{ name, url }` | – | Footer links, shown with the name as written. The RSS link is added automatically. |

Example with every parameter:

```yaml
params:
  description: "A fast, accessible, independent publication."
  author: "Jane Doe"
  startYear: 2018
  images: ["images/og-default.png"]
  dateFormat: "2006-01-02"
  logo: "images/logo.png"
  favicon: "favicon.ico"
  apple_touch_icon: "apple-touch-icon.png"
  summaryLength: 150
  ShowCategories: true
  ShowCopyLink: true
  showtoc: true
  # mainSections: ["posts"]
  # defaultTheme: "auto"
  # noindex: true
  # privacyPage: "/pages/privacy"
  # rssFullContent: true
  socialIcons:
    - name: "X"
      url: "https://x.com/yourhandle"
    - name: "YouTube"
      url: "https://www.youtube.com/yourhandle"
```

---

## Front matter

```yaml
---
title: "Article title"
date: 2026-10-16T12:00:00+03:00
description: "Used in post lists, the meta description and social cards."
images: ["cover.jpg"]       # List thumbnail and social image
authors: ["omer"]
categories: ["Blog"]
tags: ["linux", "self-hosting"]
toc: true                   # Optional: table of contents (needs ## headings)
noindex: true               # Optional: keep this page out of search engines
---
```

Tags are displayed as written (Hugo would otherwise title-case them). To show a tag with a
different label, create `content/tags/<tag>/_index.<lang>.md` with a `title`.

---

## Table of contents

1. `params.showtoc` must not be `false` (master switch).
2. The post needs `toc: true` in its front matter.
3. The post must contain headings (`##`, `###`); otherwise no empty box is shown.

On screens `80rem` (1280px at default font size) and wider the table of contents is a sticky sidebar in the right margin next to
the centered 46rem article column (without widening the header or footer), highlighting the current
section while reading. On phones and tablets (`< 80rem`) it is a collapsible box above the text.

---

## Images

**Markdown images** (render hook `_markup/render-image.html`):
- Page bundle and asset images are resized to responsive WebP widths (`480w`, `900w`, and up to `1700w`, quality 80) with `srcset`, `sizes`, and `width`/`height`, so the page doesn't jump while loading. If an image cannot be processed, the original file is used with a build warning instead of failing the build; missing local image paths also emit a build warning.
- The first image near the top of a page loads eagerly with high priority; below-the-fold and subsequent images load lazily.
- SVG and GIF are used as they are (GIF animation is kept).
- `alt` uses the Markdown image description (`![description](image.jpg)`) first; if left empty, it
  falls back to the image resource's front matter `params.alt`, or renders `alt=""` when neither is
  set (for decorative or captioned images). On standalone images, a Markdown title (`![description](image.jpg "Caption")`) renders a `<figure>` with `<figcaption>` (supporting inline Markdown such as links); on inline images it becomes the `title` attribute.

**List thumbnails.** The first entry of `images` in front matter (or the first image in the page bundle when `images` is omitted) becomes a 280×280 WebP thumbnail (shown at 120px, 80px on phones). Missing or unprocessable files are skipped without a broken image or build error.

---

## Taxonomies and authors

- `/tags/`, `/categories/` and `/authors/` list all terms alphabetically with the number of posts.
  Their titles come from i18n (`taxonomy_tags`, `taxonomy_categories`, `taxonomy_authors`)
  unless the taxonomy has its own `_index` file.
- A term page (for example `/tags/linux/`) lists its posts.

Author profiles live at `content/authors/<slug>/_index.<lang>.md`:

```yaml
---
title: "Jane Doe"
description: "Short description for search engines."
bio: "One or two sentences shown under the name."
social:
  website: "https://example.com"   # or homepage
  x: "https://x.com/janedoe"
  instagram: "https://instagram.com/janedoe"
  youtube: "https://youtube.com/@janedoe"
  github: "https://github.com/janedoe"
  linkedin: "https://linkedin.com/in/janedoe"
  mastodon: "https://mastodon.social/@janedoe"
  bluesky: "https://bsky.app/profile/janedoe.bsky.social"
---
```

Posts reference the author with `authors: ["jane-doe"]`.

---

## Shortcodes

**Video** (page bundle file or URL):

```markdown
{{< video src="demo.mp4" poster="poster.jpg" title="Accessible name" caption="Shown under the video" >}}
```

Parameters: `src` (required), `poster`, `caption`, `title`, `type` (MIME type, detected from the
extension by default).

**Audio:**

```markdown
{{< audio src="episode-1.mp3" title="Episode 1" >}}
```

Parameters: `src` (required), `title`, `type`.

**YouTube and Vimeo (click to load):** the theme replaces Hugo's built-in shortcodes, so existing
content keeps working:

```markdown
{{</* youtube dQw4w9WgXcQ */>}}
{{</* youtube id="dQw4w9WgXcQ" title="Accessible name" start="42" */>}}
{{</* vimeo 166807261 */>}}
```

No requests are made from the visitor's browser to YouTube or Vimeo until the visitor clicks play:
a 16:9 preview with a localized privacy notice is shown, then the player is inserted
(`youtube-nocookie.com`, Vimeo with `dnt=1`). Preview thumbnails are fetched during the Hugo build
process and served locally from the website (`/embeds/`); if they can't be fetched (offline build,
removed video) a neutral placeholder is shown. Without JavaScript the preview links to the video on
the provider's site. Set `params.privacyPage` (e.g. `"/pages/privacy"`) to link the notice to your
privacy policy.

---

## SEO, feeds and metadata

- Canonical URL, `hreflang` alternates for every translation plus `x-default` (pointing to the default site language) in both `<head>` and `sitemap.xml` (which also automatically omits pages with `noindex: true`).
- Open Graph (`og:site_name`, clean `og:title` without duplicated site name, `og:locale` with language fallback, `article:published_time`, `article:modified_time`, `article:author`, `article:tag`) and Twitter/X card tags (`twitter:site`, automatic `summary_large_image` for landscape images and `summary` for square/portrait images so avatars are never cropped). Large `og:image` resources (`>= 1200×630` or `> 1200px`) are automatically resized to JPEG (with `og:image:width` and `og:image:height` metadata), while smaller images are left unstretched.
- Auto-generated summaries used in post lists, `<meta name="description">`, social tags, and RSS descriptions automatically strip media shortcode UI blocks (`embed-consent`, `video`, `audio`), heading anchors, and screen-reader-only spans so UI notices never leak into excerpts.
- JSON-LD `BlogPosting` + `BreadcrumbList` on posts (headline, description, dates, `wordCount`, `articleSection`, `keywords`, `isAccessibleForFree`, sized `ImageObject`, language, single or multiple authors with `@id` and `sameAs` social links, asset-resolved publisher logo), `ProfilePage` + `BreadcrumbList` on author pages (with `sameAs` and `WriteAction` article count), and `WebSite` (with `Organization` publisher and `sameAs`) on the home page.
- RSS (`layouts/rss.xml`): the home feed contains only `mainSections` posts; section and term feeds
  contain their own pages. Supports `services.rss.limit`, multiple `<dc:creator>` authors, and optional full content via `params.rssFullContent` (automatically rewriting relative media/link URLs to absolute URLs). Feed discovery link in `<head>`.
- `robots.txt` with the sitemap location (needs `enableRobotsTXT: true`).

**Render hooks & reading aids:**
- Headings (`_markup/render-heading.html`): adds `#` anchor links to `h2`–`h4` headings inside articles, rendering the `#` symbol via CSS (`::before`) with a localized `aria-label` so `#` characters never leak into copied text or extracted search fragment titles.
- Links (`_markup/render-link.html`): links to content pages are resolved with `GetPage`, so they
  keep the language prefix; only `http`, `https`, `mailto` and `tel` are allowed; external links (excluding same-host absolute URLs) open in a new tab with `rel="noopener"` and a localized screen-reader notice.
- Tables (`_markup/render-table.html`): wrapped in a horizontally scrollable container that automatically gains keyboard focusability (`tabindex="0"`, `role="region"`) and a localized `aria-label` when wider than the column.
- Code blocks: subtle copy-to-clipboard button added automatically when JavaScript is enabled.
- Updated date: posts whose `lastmod` is on a later day than `date` display a localized updated date in the post header.

---

## Accessibility

- Skip link, visible `:focus-visible` outline, `aria-current` for the current menu item and language.
- Menus and the language selector work with mouse, touch and keyboard; `Escape` closes them and
  returns focus. Submenus that have their own link use a separate toggle button.
- Header buttons and menu items are at least 44px tall on touch screens.
- Search modal (`<dialog>`): manages focus trapping and restoration on close, supports `Ctrl+K` / `⌘K` and `/` shortcuts plus `↑`/`↓`/`Enter`/`Esc` keyboard navigation, announces result counts via `aria-live="polite"`, and renders all text safely via DOM nodes without `innerHTML`.
- Decorative icons are hidden from screen readers; icon-only buttons have labels.
- `prefers-reduced-motion` and print styles are supported.

---

## Search

Lucidark supports Hugo's built-in client-side search (`site.SearchClient`, Hugo 0.172.0+). When enabled in `hugo.yaml`, a search button appears in the header (`Ctrl+K` / `⌘K` or `/` shortcut) and opens a native `<dialog>` modal with zero third-party requests:

- **Lazy loading & multilingual stemming:** the ES module client and per-language index (`meta.json` + chunks) are fetched only when the search modal is first opened, using Hugo's built-in Snowball stemmer for each configured language.
- **Grouped page & heading results:** with `fragments: true`, matches are grouped by page (`groupByPage: true`) with direct `#anchor` sub-section links, diacritic- and Turkish-aware `<mark>` highlighting, `↑`/`↓` arrow navigation, `Enter` activation (closing the modal cleanly on same-page jumps), and incremental pagination.

```yaml
search:
  enable: true
  fragments: true
  includes:
    - kind: page
```

If `search.enable` is omitted or `false`, no search button, dialog, or index assets are emitted.

---

## Extension points

Create these files in the site's `layouts/_partials/` to add code without editing the theme:

- `extend_head.html`: end of `<head>` (meta tags, fonts, analytics, consent banner).
- `extend_footer.html`: end of `<body>` (scripts).

Any theme template can also be overridden by a file with the same path in the site's `layouts/`.

> **Notes for overrides & strict CSP:**
> - Pagination is centralized in `_partials/paginator.html` (supporting optional front matter `pagerSize` and `paginate: false`). To customize paginated page collections, override `_partials/paginator.html` so `<head>` canonical URLs and list templates stay in sync automatically.
> - If deploying with a strict Content Security Policy (`script-src 'self'` without `'unsafe-inline'`), note that `head.html` (FOUC prevention), `page.html` (pre-paint mobile TOC collapse), and `baseof.html` (`onerror` fallback) use small inline scripts/handlers that require CSP hashes or nonces.

---

## File structure

```text
lucidark/
├── assets/
│   ├── css/style.css            # All styles; single-block light-dark() design tokens at the top
│   └── js/theme.js              # Theme & navigation dropdowns, mobile header, search modal, TOC, copy buttons
├── i18n/                        # en.toml, tr.toml
├── layouts/
│   ├── baseof.html              # Page skeleton
│   ├── home.html                # Home page post list
│   ├── list.html                # Section lists
│   ├── taxonomy.html            # /tags/, /categories/, /authors/
│   ├── term.html                # One tag, category or author
│   ├── page.html                # Posts and pages
│   ├── 404.html
│   ├── rss.xml
│   ├── sitemap.xml
│   ├── robots.txt
│   ├── _markup/                 # Render hooks: heading, image, link, table
│   ├── _partials/               # head, seo, jsonld, header, site-logo, footer, paginator,
│   │                            # pagination, post-summary, plain-summary, resolve-image,
│   │                            # share-copy, date, icon, page-title, embed-consent,
│   │                            # search-dialog, extend_head, extend_footer
│   └── _shortcodes/             # audio, video, youtube, vimeo
├── archetypes/default.md
├── CHANGELOG.md
├── LICENSE
├── README.md
└── theme.toml
```
