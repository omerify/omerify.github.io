# Changelog

All notable changes to the Lucidark theme will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.5.3] - 2026-12-29

### Fixed
- **Feed-only home `AlternativeOutputFormats` fallback (`layouts/_partials/seo.html`)**: restricted the home-page `AlternativeOutputFormats` fallback on pages without their own alternate formats (such as `outputs: [HTML]` tag term pages) strictly to syndication feed media types (`application/rss+xml`, `application/atom+xml`, `application/feed+json`), preventing site-level `text/markdown` alternates from pointing subpages to the home page's `index.md`.
- **Stylesheet version header (`assets/css/style.css`)**: synced the top file banner comment with the current theme release version.

## [2.5.2] - 2026-12-24

### Added
- **Multilingual XML sitemap with `x-default` & `noindex` filtering (`layouts/sitemap.xml`)**: added a custom XML sitemap template that automatically excludes pages marked `noindex: true` (matching `<meta name="robots" content="noindex, follow">`) and emits `<xhtml:link rel="alternate" hreflang="x-default">` alongside per-language alternates so XML sitemaps match `<head>` `hreflang` links 1:1.
- **E-E-A-T `ProfilePage`, `Person.sameAs` & enriched `BlogPosting` JSON-LD (`layouts/_partials/jsonld.html`)**: added Google `ProfilePage` + `BreadcrumbList` structured data on author term pages (including `@id`, bio, `sameAs` social profile links from `.Params.social`, and `WriteAction` article counts), linked article `Person` entities via `@id` and `sameAs`, enriched `BlogPosting` with `articleSection`, `isAccessibleForFree`, and sized `ImageObject` metadata (`width`/`height`), and added `Organization` `publisher` + `sameAs` (`socialIcons`) to `WebSite` schema while skipping JSON-LD on `404`, `noindex`, and paginated (`page > 1`) views.

## [2.5.1] - 2026-12-20

### Fixed
- **Taxonomy index `rel="alternate"` links (`layouts/_partials/seo.html`)**: removed the `eq $page.Kind "taxonomy"` fallback to home-page `AlternativeOutputFormats` so taxonomy index pages (`/categories/`, `/tags/`, `/authors/`) emit their own alternate output formats (such as their own RSS feed and `text/markdown` output) instead of duplicating or misdirecting them to the home page.

## [2.5.0] - 2026-12-16

### Added
- **Built-in native search modal (`layouts/_partials/search-dialog.html`, `layouts/_partials/header.html`, `layouts/baseof.html`, `layouts/_partials/icon.html`, `assets/js/theme.js`, `assets/css/style.css`, `i18n/*`, `README.md`)**: integrated Hugo v0.172.0+'s `site.SearchClient` ES module into a zero-dependency accessible `<dialog>` modal triggered from a header button or via `Ctrl+K` / `⌘K` and `/` shortcuts, featuring lazy index loading, grouped page + heading-fragment results (`groupByPage: true`), diacritic/Turkish-aware `<mark>` highlighting, keyboard arrow navigation, incremental "Show more" pagination, automatic modal dismissal on result activation (including same-page `#anchor` jumps), drag-selection-safe backdrop closing, and automatic omission when `search.enable` is `false`.

### Changed
- **Streamlined mobile header (`layouts/_partials/header.html`, `assets/css/style.css`, `assets/js/theme.js`)**: kept only the brand logo, search button, and menu toggle in the mobile (`<= 640px`) top bar via CSS Grid, relocated the language and theme selectors (with visible mode/language labels and left-anchored dropdowns) into a hairline-separated preferences row inside the collapsible mobile drawer without duplicating DOM elements or changing desktop layout, and scoped language-dropdown hover strictly to desktop (`>= 641px`).
- **CSS-rendered heading anchor symbol (`layouts/_markup/render-heading.html`, `assets/css/style.css`)**: moved the visible `#` anchor character from HTML text content into `.heading-anchor::before` while preserving the localized `aria-label`, preventing `#` characters from appearing inside Hugo's extracted search fragment titles.
- **Minimum Hugo version (`theme.toml`, `README.md`)**: bumped `min_version` to `0.172.0`.

## [2.4.2] - 2026-12-15

### Added
- **Standalone image `<figure>` / `<figcaption>` rendering (`layouts/_markup/render-image.html`, `README.md`)**: standalone block images with a Markdown title (`![alt](image.jpg "Caption")`, enabled when `markup.goldmark.parser.wrapStandAloneImageWithinParagraph: false`) now render as `<figure>` elements with `<figcaption>` supporting inline Markdown (such as links and emphasis), while inline images retain their `title` attribute.

### Changed
- **Overflow-aware scrollable table regions (`layouts/_markup/render-table.html`, `assets/js/theme.js`, `README.md`)**: moved `tabindex="0"`, `role="region"`, and `aria-label` assignment to `theme.js` (backed by `ResizeObserver`) so only tables that actually overflow horizontally become keyboard-focusable regions (automatically numbering labels when multiple tables overflow on the same page), eliminating dead focus stops and duplicate landmarks on narrow tables.
- **Above-the-fold first-image priority & theme-agnostic `static/` lookup (`layouts/_markup/render-image.html`, `layouts/_partials/resolve-image.html`)**: restricted `loading="eager" fetchpriority="high"` to first images appearing near the top of the content (first 1,200 characters) so below-the-fold single images lazy-load, and replaced hardcoded `themes/lucidark/static/` checks with dynamic `themes/*/static/` discovery.

### Fixed
- **RSS zero-date `<pubDate>` & taxonomy index feeds (`layouts/rss.xml`)**: guarded `<pubDate>` with `not .PublishDate.IsZero` so undated pages no longer emit `Mon, 01 Jan 0001`, and updated taxonomy index feeds (`/categories/index.xml`, `/tags/index.xml`, `/authors/index.xml`) to aggregate unique regular articles sorted by date instead of listing empty term stub items.
- **Full RTL CSS logical properties, table cell image spacing & hover bridges (`assets/css/style.css`)**: converted physical `left`/`right` paddings, margins, borders, text alignments, dropdown anchors, TOC sidebar positioning, back-to-top button, and skip link to CSS logical properties (`*-inline-start` / `*-inline-end`), kept `<pre>` code blocks and `.share-copy-input` URLs `direction: ltr`, mirrored post-navigation arrows under `[dir="rtl"]`, reset `2em` vertical image margins inside `<th>`/`<td>` cells, and scoped dropdown `::after` hover bridges strictly to open/hovered menus.

## [2.4.1] - 2026-11-27

### Added
- **Theme selector dropdown (`header.html`, `style.css`, `theme.js`, `i18n/*`)**: replaced the cycling theme button with a compact accessible disclosure dropdown (`.theme-selector` / `#theme-menu`) listing **Auto**, **Light**, and **Dark** options with icons, checkmarks, `aria-pressed` states, click-outside/mobile-menu dismissal, and `Escape` focus restoration matching `.lang-selector`.
- **Legacy `light-dark()` CSS fallback (`assets/css/style.css`)**: added an `@supports not (color: light-dark(#000, #fff))` block providing explicit light-mode tokens and hiding `.theme-selector` on pre-2024 browsers (Safari < 17.5, Chrome < 123).

### Changed
- **`aria-describedby` external link notices (`baseof.html`, `render-link.html`, `footer.html`, `term.html`, `embed-consent.html`, `plain-summary.html`, `rss.xml`)**: moved the localized `"opens in a new tab"` text to a single `<span id="new-tab-note" hidden>` in `baseof.html` referenced via `aria-describedby="new-tab-note"` so external links no longer inflate `.WordCount` / `.ReadingTime` or pollute search indices, and simplified `plain-summary.html` and `rss.xml`.
- **Single-source browser chrome colors (`head.html`, `style.css`, `theme.js`)**: extracted `--chrome-bg` light/dark values directly from `style.css` at build time onto `<meta name="theme-color" data-light="..." data-dark="...">`, removing `@property` declarations and duplicated hex colors across `<head>` and `theme.js`.
- **Paginator & cache-key refinements (`home.html`, `list.html`, `term.html`, `pagination.html`, `head.html`, `post-summary.html`, `rss.xml`, `resolve-image.html`, `render-image.html`)**: passed the computed `$pag` directly to `pagination.html` (eliminating ~1,276 redundant `paginator.html` calls), included `.Path` alongside `.RelPermalink` and `.Language.Lang` in `partialCached` keys for headless-page safety, and inlined active-theme `static/` checks while removing the unused `static-exists.html` partial.

## [2.4.0] - 2026-11-27

### Added
- **3-state theme toggle (`header.html`, `head.html`, `baseof.html`, `theme.js`, `style.css`, `icon.html`, `i18n/*`)**: upgraded `#theme-toggle` to cycle through **Auto** (follows OS `prefers-color-scheme` live), **Light**, and **Dark** modes with a dedicated `monitor` icon for Auto, OS-aware first-click switching, and localized `aria-label` / `title` descriptions (`theme_auto`, `theme_light`, `theme_dark`), removing the ambiguous `aria-pressed` + `"Toggle"` pairing.
- **Extended SEO & structured data (`seo.html`, `jsonld.html`, `README.md`)**: added `<meta name="author">`, Open Graph `<meta property="article:author">` and `<meta property="article:tag">`, Twitter `<meta name="twitter:site">` (via `params.twitterSite` or automatic fallback from `socialIcons`), and `BreadcrumbList` JSON-LD schema on article pages.
- **Modular `<head>`, image, logo & pagination partials (`seo.html`, `jsonld.html`, `resolve-image.html`, `site-logo.html`, `paginator.html`, `static-exists.html`)**: extracted Open Graph/Twitter metadata into `seo.html` and structured data into `jsonld.html`, unified page image lookup into `resolve-image.html`, centralized `.Paginate` calls (with optional front matter `pagerSize` and `paginate: false` support) in `paginator.html`, and added theme-aware `static/` lookup in `static-exists.html`.

### Changed
- **Single-block CSS `light-dark()` tokens (`style.css`, `head.html`, `theme.js`)**: consolidated light, dark, and no-JS dark color tokens into a single `:root` block using `color-scheme: light dark` and `light-dark()` (May 2024+ Baseline), registered `--bg-color` and `--chrome-bg` via `@property` so `meta[name="theme-color"]` synchronization always reads concrete colors, forced `color-scheme: light` in `@media print`, and unified `600px` mobile rules into the `640px` breakpoint.
- **Build performance via `partialCached` (`head.html`, `home.html`, `list.html`, `term.html`, `post-summary.html`, `rss.xml`, `header.html`, `baseof.html`, `page.html`, `share-copy.html`)**: cached `plain-summary.html`, `resolve-image.html`, `post-summary.html`, `site-logo.html`, `footer.html`, `static-exists.html`, and `icon.html`, eliminating redundant summary, image-resolution, and SVG rendering passes across lists and feeds.

### Fixed
- **Retina header logo & CLS (`site-logo.html`, `header.html`, `jsonld.html`)**: automatically downscales oversized raster logos in `assets/` to `132px` height (`3×` Retina for the `44px` display height) using Lanczos resampling, emits intrinsic `width`/`height` attributes for both raster and `viewBox` SVG logos to prevent layout shift, and resolves asset-backed `publisher.logo` URLs in JSON-LD.
- **Square/portrait social card cropping & duplicate `og:title` site name (`head.html`, `seo.html`)**: uses `summary` instead of `summary_large_image` on `twitter:card` when the resolved image is square or portrait (or an unsized default fallback), and omits the `| <Site Title>` suffix from `og:title` and `twitter:title` since `og:site_name` is already emitted separately.
- **Full-content RSS relative URLs & UI artifacts (`layouts/rss.xml`)**: converts root-relative `src`, `href`, `poster`, `srcset`, and fragment `#...` links in `<content:encoded>` to absolute URLs and strips `.heading-anchor` and `.visually-hidden` spans when `params.rssFullContent` is enabled.
- **Screen-reader external link notices & scrollable table regions (`render-link.html`, `render-table.html`, `footer.html`, `term.html`, `embed-consent.html`, `plain-summary.html`, `i18n/*`)**: appended localized `.visually-hidden` `"opens in a new tab"` notices to `target="_blank"` external links (stripping them in `plain-summary.html` so excerpts stay clean) and added `role="region"` with a localized `aria-label` (`data_table`) on focusable `.table-wrap` containers.

## [2.3.2] - 2026-11-26

### Removed
- **Optional design override parameters (`head.html`, `baseof.html`, `style.css`, `README.md`)**: removed `readingFont` (`data-reading="serif"`, `--serif`, `--reading-font`), `primaryColor`, `primaryColorDark`, `bgColor`, `bgColorDark`, `bodyFont`, `headingFont`, and `googleFonts`, along with the inline `<style>` override block and Google Fonts `<link>` tags in `head.html`. The theme uses its fixed CSS design tokens in `assets/css/style.css` with no external font requests.

### Changed
- **Copy-link partial & section naming (`share-copy.html`, `page.html`, `style.css`, `README.md`)**: renamed `layouts/_partials/share-buttons.html` to `layouts/_partials/share-copy.html` and updated `<section class="share-buttons">` (and its `@media print` rule) to `.share-copy-section` to accurately reflect that the section only holds the copy-page-link control.

## [2.3.1] - 2026-11-26

### Removed
- **Social media sharing buttons (`share-buttons.html`, `page.html`, `icon.html`, `style.css`, `README.md`)**: removed `ShowShareButtons`, `shareNetworks`, all external social-network share links/styles (`.share-links`, `.share-btn`), and unused brand/`email` SVG icons from `icon.html`, keeping the copy-page-link share section (`ShowCopyLink`) under posts.

### Added
- **Summary sanitizer helper (`layouts/_partials/plain-summary.html`)**: strips media shortcode UI blocks (`embed-consent` `<figure>`, `<video>`, `<audio>`, and `.post-audio` wrappers) and `.heading-anchor` `#` links using RE2-compatible patterns, inserts spaces between adjacent HTML block boundaries before `plainify`, and falls back to `.Content` when an auto-generated `.Summary` includes a media block.
- **Responsive Open Graph image sizing (`head.html`)**: automatically resizes large processable `og:image` resources (`>= 1200×630` via `Fill "1200x630 Smart jpg q85"`, or `> 1200px` via `Fit "1200x1200 jpg q85"`) and emits `og:image:width` and `og:image:height` without upscaling smaller logos/avatars.
- **Missing local image build warning (`layouts/_markup/render-image.html`)**: emits a `warnf` diagnostic when a local non-bundle image path is missing from `static/`.
- **RTL language direction (`layouts/baseof.html`)**: outputs `dir="{{ .Site.Language.Direction }}"` on `<html>` when configured.

### Fixed
- **Media UI text leaking into excerpts & metadata (`head.html`, `post-summary.html`, `rss.xml`)**: switched summary fallbacks to `plain-summary.html` so click-to-load embed notices and unsupported-media fallback strings no longer appear in `<meta name="description">`, social cards, post list summaries, or RSS item descriptions.
- **Language switcher fallbacks (`header.html`)**: added `.Language.Lang` fallbacks for `.Language.Label` and used `.Language.Locale | default $lang` for `hreflang` consistency.
- **RSS `<atom:link>` formatting & `<head>` whitespace (`rss.xml`, `head.html`)**: kept `<lastBuildDate>` and `<atom:link>` on separate lines in `rss.xml` and trimmed template logic whitespace in `head.html`.

### Documentation
- **Multilingual & theme configuration (`README.md`)**: documented `languages.<code>.label`, `locale`, and `direction`, updated parameter and file-structure references, and documented missing-image warnings, `og:image` resizing, and media-notice stripping.

## [2.3.0] - 2026-11-25

### Added
- **Responsive Markdown images (`layouts/_markup/render-image.html`)**: generates responsive WebP variants (`480w`, `900w`, up to `1700w`) with `srcset` and `sizes` attributes, and wraps `$img.Width` metadata reads in `try` blocks so malformed images never abort the build.
- **Heading anchor links (`layouts/_markup/render-heading.html`, `style.css`, `i18n/*`)**: adds subtle `#` anchor links to `h2`–`h4` article headings with localized `aria-label` descriptions (`heading_link`).
- **Code block copy buttons (`theme.js`, `style.css`, `baseof.html`, `i18n/*`)**: adds a copy-to-clipboard button to `.highlight` and standalone `<pre>` blocks using localized labels (`copy_code`, `code_copied`) and a shared `aria-live` status region, stripping inline line-number spans (`.ln`) when copying.
- **Updated date display (`layouts/page.html`, `layouts/_partials/date.html`, `layouts/_partials/icon.html`, `i18n/*`)**: displays a localized `"Updated"` / `"Güncellendi"` date with a `refresh` icon in post headers when `Lastmod` falls on a later calendar day than `Date`.
- **Live OS theme synchronization (`head.html`, `theme.js`)**: tracks `data-theme-source` (`auto`, `config`, `user`) so visitors without a manual toggle preference follow live OS dark/light mode changes automatically.
- **Optional full-content RSS (`layouts/rss.xml`)**: added `params.rssFullContent` to emit `<content:encoded>` CDATA payloads when enabled, plus `<lastBuildDate>` zero-date guarding and multiple `<dc:creator>` elements for multi-author posts.
- **Extended structured data & Open Graph (`head.html`)**: added `<meta property="og:site_name">`, home page `WebSite` JSON-LD schema, `wordCount`, `keywords`, and multi-author `Person` arrays in `BlogPosting` JSON-LD.

### Changed
- **Browser chrome theme color (`head.html`, `theme.js`)**: `meta[name="theme-color"]` now tracks `--chrome-bg` (`#f3f5f8` light / `#141c28` dark) with `--bg-color` fallback so the mobile browser UI matches `.site-header`.
- **Fluid TOC breakpoint (`page.html`, `theme.js`, `style.css`)**: switched the desktop TOC sidebar breakpoint from `1280px` to `80rem` so enlarged browser root font sizes do not cramp the sidebar, and added indentation styling for `h4` TOC entries.
- **Distinct non-YouTube embed play button & provider abstraction (`embed-consent.html`, `youtube.html`, `vimeo.html`, `i18n/tr.toml`, `style.css`)**: added `data-provider` scoping, gave Vimeo/non-YouTube embeds a neutral circular play icon instead of the YouTube red rounded rectangle, added `role="button"` and `Space` key support, and removed the Turkish-specific `providerTrDative` coupling.
- **Keyboard-accessible tables (`layouts/_markup/render-table.html`)**: added `tabindex="0"` to `.table-wrap` for keyboard horizontal scrolling.
- **Logo sizing (`layouts/_partials/header.html`)**: removed hardcoded `width="44" height="44"` on static logos and resolved dimensions dynamically when the logo is an asset resource.
- **Exact resource lookup priority (`render-image.html`, `post-summary.html`, `head.html`, `audio.html`, `video.html`)**: checks `.Resources.Get` before `.Resources.GetMatch` to avoid unintended wildcard matches.
- **Default archetype (`archetypes/default.md`)**: added `authors: []` and `toc: false`.

### Fixed
- **TOC upward scrollspy (`theme.js`)**: tracked intersecting headings accurately with a `0.30` viewport threshold matching `rootMargin`, fixing cases where scrolling upward left the following section highlighted.
- **Embed notice CSS specificity (`style.css`)**: scoped `.post-content .embed-consent-notice` so `.post-content figcaption` no longer overrides its font size and alignment.
- **Focus outlines & border radius (`style.css`, `share-buttons.html`)**: removed `border-radius: 2px` from `:focus-visible`, prevented `.share-copy` `overflow: hidden` from clipping inner focus outlines, and moved copy-link `aria-live` announcements to a dedicated `.visually-hidden` status element.
- **Entity double-escaping & empty summary paragraphs (`post-summary.html`, `rss.xml`, `head.html`)**: added `htmlUnescape` on plainified summaries in `post-summary.html` and `rss.xml`, skipped empty `<p>` tags when summary text is empty, and removed redundant `plainify` in `head.html` JSON-LD `description`.
- **No-JS dead controls (`style.css`)**: hid `#theme-toggle` and `.share-copy-btn` when `data-js` is absent.
- **SEO & link edge cases (`head.html`, `header.html`, `page.html`, `render-link.html`)**: normalized leading `/` on `favicon`, `apple_touch_icon`, `Site.Params.images`, and `Site.Params.logo` for subdirectory `baseURL` deployments; pointed `hreflang="x-default"` to `hugo.Sites.Default`; added `.Language.Lang` fallback for `og:locale`; guarded zero `.Date` and `.ReadingTime` in `page.html`; and kept same-host absolute links in the current tab.

## [2.2.2] - 2026-11-01

### Fixed
- **Fault-tolerant Markdown and thumbnail image processing (`layouts/_markup/render-image.html`, `layouts/_partials/post-summary.html`)**: wrapped `.Resize` and `.Fill` image operations (as well as fallback `.Width` / `.Height` metadata reads) in `try` blocks with `warnf` diagnostics so corrupted or unprocessable image files degrade gracefully instead of aborting the Hugo build.

### Removed
- **Google Analytics integration (`layouts/_partials/head.html`, `README.md`)**: removed the `enableGoogleAnalytics` parameter and built-in `gtag.js` snippet completely so the theme contains no Google Analytics code.

## [2.2.1] - 2026-11-01

### Fixed
- **Fault-tolerant YouTube and Vimeo preview processing (`layouts/_shortcodes/youtube.html`, `layouts/_shortcodes/vimeo.html`)**: wrapped Vimeo oEmbed `transform.Unmarshal` and both shortcodes' image `Crop` / `Fill` operations in `try` blocks and checked `reflect.IsImageResourceProcessable` before image processing so malformed API responses or unprocessable image payloads fall back to the neutral placeholder with a build warning instead of failing the Hugo build.
- **Query string preservation on internal Markdown links (`layouts/_markup/render-link.html`)**: preserved `$u.RawQuery` (`?query`) before `$u.Fragment` (`#fragment`) when resolving relative content links through `.Page.GetPage`.

### Documentation
- **Build-time vs. visitor-browser request clarification (`README.md`, `layouts/_partials/embed-consent.html`)**: clarified that no requests are made from the visitor's browser to YouTube or Vimeo until play is clicked, while preview thumbnails are fetched during the Hugo build process and served locally.

## [2.2.0] - 2026-11-01

### Added
- **Click-to-load YouTube and Vimeo embeds (`layouts/_shortcodes/youtube.html`, `layouts/_shortcodes/vimeo.html`, `layouts/_partials/embed-consent.html`, `theme.js`, `style.css`, `i18n/*`)**: the theme now overrides Hugo's built-in `youtube` and `vimeo` shortcodes (same syntax: `{{</* youtube ID */>}}`, `{{</* vimeo ID */>}}`). Opening a page makes no request to the provider: a 16:9 preview with a play button and a localized privacy notice is shown instead, and the player (`youtube-nocookie.com` / Vimeo with `dnt=1`) is only inserted after the click. Preview images are downloaded once at build time (`resources.GetRemote`, Vimeo through oEmbed), cropped to 480×270 WebP and served from the site under `/embeds/`; if they can't be fetched a neutral placeholder is used. Without JavaScript the preview links to the video on the provider's site. Optional parameters: `title`, and `start` for YouTube.
- **`privacyPage` parameter**: path of a content page (e.g. `"/pages/privacy"`) linked from the embed notice in the current language.

## [2.1.7] - 2026-10-31

### Fixed
- **Browser UI color follows the manually chosen theme (`head.html`, `theme.js`)**: the `<meta name="theme-color">` tags only followed the OS `prefers-color-scheme`, so the mobile address bar kept the wrong color after the theme toggle was used. The head script and the toggle handler now set both tags to the active `--bg-color` (custom `bgColor` / `bgColorDark` overrides included); the static media-based tags remain as the no-JS fallback.
- **No open-then-close jump of the table of contents on small screens (`page.html`)**: the `<details>` element is rendered `open` (so it stays usable without JS) and was collapsed only by the deferred `theme.js`, causing a visible layout shift below 1280px. A tiny inline script right after the `<details>` now collapses it while the page is still being parsed, before first paint.
- **Desktop table of contents can no longer be collapsed with the keyboard (`theme.js`)**: `pointer-events: none` only blocked the mouse; Enter/Space on the focused `<summary>` still closed the always-open sidebar, with no visible chevron to reopen it. On desktop the summary's click is now prevented and it is removed from the tab order (`tabindex="-1"`); both are restored when crossing back below the breakpoint.
- **Post list thumbnails for `static/` images (`post-summary.html`, `head.html`)**: front matter `images` pointing to a file in `static/` was used for `og:image` but ignored in post lists. The list now uses the same `static/` fallback (via `relURL`), and leading slashes are trimmed before `absURL` in `head.html` so both resolve correctly under a `baseURL` subdirectory.

## [2.1.6] - 2026-10-31

### Fixed
- **Single source of truth (`.active`) for desktop dropdowns (`theme.js`, `style.css`)**: scoped CSS `:hover` dropdown rules to `:root:not([data-js])` and updated `mouseenter` in `theme.js` to call `setOpen(dropdown, true)`, eliminating visual vs. `aria-expanded` state desynchronization when clicking or pressing `Escape` while hovering.
- **Runtime error fallback for `data-js` (`theme.js`)**: wrapped navigation initialization in a `try / catch` block that removes `data-js` from `:root` if an unexpected runtime exception occurs, complementing the `<script onerror>` network fallback.
- **Distinct meta descriptions for term and taxonomy pages (`head.html`)**: generated contextual fallback descriptions for term pages (`.Params.bio` or `<Term> — <N Posts>`) and taxonomy index pages (`<Taxonomy> — <Site Description>`) when front matter `description` is omitted, avoiding duplicate homepage descriptions across tag and category archives.
- **English 404 description phrasing (`i18n/en.toml`)**: updated `404_text` to `"The page you are looking for does not exist. It may have been renamed or removed."`, removing the leftover `"on this mirror"` wording and matching the Turkish translation.

## [2.1.5] - 2026-10-31

### Fixed
- **Zero-CLS mobile menu initialization with script-error fallback (`head.html`, `baseof.html`, `theme.js`)**: restored `root.setAttribute("data-js", "")` inside the synchronous `<head>` script so the mobile menu starts collapsed before first paint (preventing Cumulative Layout Shift on mobile connections), and added `onerror="document.documentElement.removeAttribute('data-js')"` on the deferred `theme.js` `<script>` tag in `baseof.html` so navigation automatically falls back to its open state if the external script fails to load.
- **Subdirectory-safe static path resolution (`layouts/_markup/render-image.html`, `layouts/_shortcodes/audio.html`, `layouts/_shortcodes/video.html`)**: normalized leading slashes with `strings.TrimPrefix "/"` before passing static fallback paths to `relURL` so both `img/file.jpg` and `/img/file.jpg` respect `baseURL` subdirectories.

## [2.1.4] - 2026-10-31

### Fixed
- **No-JS mobile & desktop navigation progressive enhancement (`theme.js`, `style.css`)**: added a dedicated `data-js` attribute on `:root` in `theme.js` after navigation event listeners are bound, scoped mobile `.header-bottom` hiding and `.menu-toggle` visibility to `:root[data-js]`, kept mobile `.submenu` expanded under `:root:not([data-js])`, and added `:root:not([data-js])` `:focus-within` rules so keyboard and touch users can open dropdowns when JavaScript is disabled or fails to load.
- **Hugo 0.169+ `.Params.title` deprecation compatibility (`page-title.html`, `term.html`, `page.html`, `taxonomy.html`)**: replaced `.Params.title` accesses on tag term pages with `.File`-guarded `.Title` / `.Data.Term` checks (`{{ if .File }}{{ .Title }}{{ else }}{{ .Data.Term }}{{ end }}`), avoiding Hugo 0.169+ deprecation warnings while preserving original tag casing.
- **Accessible & safe Markdown image rendering (`layouts/_markup/render-image.html`, `README.md`)**: removed the automatic `.Page.Title` fallback when image `alt` text is left empty (`![](...)`) so images use Markdown `.PlainText` first, then resource `params.alt`, and otherwise emit `alt=""` per WCAG 2.1 SC 1.1.1; also added global `assets/` lookup (`resources.Get`) and replaced `| safeURL` on non-bundle image `src` attributes with scheme validation (`http`/`https`) and `relURL` resolution for relative/static paths.
- **Desktop dropdown hover ARIA & arrow synchronization (`theme.js`, `style.css`)**: synchronized `aria-expanded` and active state cleanup on desktop `mouseenter` / `mouseleave` and rotated `.dropdown-arrow` on desktop hover.
- **Unescaped summary fallback in meta descriptions (`head.html`)**: piped `.Summary | plainify` and `truncate 160` through `htmlUnescape` when generating `$metaDescription` so typographic HTML entities (`&rsquo;`, `&ldquo;`, `&hellip;`) are not double-escaped in `<meta name="description">`, Open Graph, Twitter cards, and JSON-LD on pages without a front matter `description`.

## [2.1.3] - 2026-10-30

### Added
- **Footer sunset accent bar (`style.css`)**: added a `3px` bottom border on `.site-footer` (`--footer-accent`: `#ea580c` in light mode, `#fb923c` in dark mode and the no-JS dark fallback) mirroring the top accent bar on `.site-header`.
- **Accessible, localized pagination partial (`layouts/_partials/pagination.html`, `i18n/*`, `style.css`)**: replaced Hugo's internal pagination partial with a dedicated theme partial wrapped in `<nav class="pagination-nav" aria-label="...">`, localized Turkish/English `aria-label` attributes (`pagination`, `page_first`, `page_previous`, `page_next`, `page_last`, `page_number`), proper link semantics (without `role="button"` on `<a>` elements), `aria-hidden="true"` on disabled placeholders, `44×44px` coarse-pointer touch targets, and print hiding.
- **Extended author social links (`layouts/term.html`, `README.md`)**: added support for `youtube`, `github`, `linkedin`, `mastodon`, and `bluesky` alongside `website`/`homepage`, `x`, and `instagram` on author profile pages.

### Fixed
- **Paginated list canonical URLs & titles (`head.html`)**: paginated views (`/page/2/`, etc.) on home, section, and term pages now emit self-referencing `<link rel="canonical">` and `og:url` URLs (`.Paginator.URL`) and append the localized page number to `<title>` (`— Sayfa 2` / `— Page 2`) instead of pointing canonical tags to page 1.
- **Meta & social description fallback (`head.html`)**: pages without their own `.Description` or `.Summary` (such as `/tags/`, `/categories/`, and `/authors/`) now fall back to `.Site.Params.description` (and `404` pages use `T "404_text"`), and multi-line whitespace is collapsed into a single line (`replaceRE "\\s+" " "`) to prevent empty or multi-line `<meta name="description">` attributes.
- **Tag term page titles (`layouts/_partials/page-title.html`)**: tag term pages (`/tags/<tag>/`) now render `#<tag>` (preserving front matter casing) in `<title>`, `og:title`, `twitter:title`, and RSS feed titles, matching their `<h1>` heading.
- **Resilient Open Graph / Twitter image resolution (`head.html`)**: unified `.Params.images` handling with `post-summary.html` to support both slice and string values (`reflect.IsSlice`), resolve bundle resources, global assets, and static files safely, and fall back to bundle images or site defaults instead of emitting broken root URLs.
- **RSS 2.0 specification compliance & localization (`layouts/rss.xml`, `head.html`)**: added the Dublin Core namespace (`xmlns:dc="http://purl.org/dc/elements/1.1/"`), rendered author names via `<dc:creator>` (emitting `<author>` only when an email address is configured), replaced hardcoded English channel title/description strings with localized `page-title.html` and `site.Params.description` values, and pointed RSS discovery on taxonomy index pages (`/tags/`, `/categories/`, `/authors/`) to the main site feed.
- **404 page SEO tags & language switcher (`head.html`, `header.html`)**: omitted `canonical`, `hreflang`, and `og:url` tags on `404` pages, pointed the language switcher on `404` pages to each language's home page instead of `/404.html`, added main RSS feed discovery fallback on regular pages, and added `HasMenuCurrent` active state support for parent menu items.
- **Table of contents upward scrollspy & encoded fragments (`theme.js`)**: improved the TOC `IntersectionObserver` callback so scrolling upward through long sections highlights the preceding heading immediately and matches both raw and percent-encoded non-ASCII heading IDs.
- **Dropdown keyboard `Tab` focus-out closing (`theme.js`)**: added a `focusout` listener on `.lang-selector` and `.has-dropdown` so open menus automatically close when keyboard focus moves outside the dropdown container.
- **Empty post navigation landmark guard (`layouts/page.html`)**: wrapped `<nav class="post-navigation">` in `{{ if or .PrevInSection .NextInSection }}` so single-post sections do not render an empty `<nav>` landmark.
- **Media shortcode asset & static path resolution (`layouts/_shortcodes/audio.html`, `layouts/_shortcodes/video.html`)**: added fallback resolution via `resources.Get` and `relURL` for `src` and `poster` attributes when media files are stored in `assets/` or `static/` instead of the page bundle.
- **Isolated light/dark & No-JS custom color overrides (`head.html`)**: scoped `primaryColor` / `bgColor` to `[data-theme="light"]` and `@media (prefers-color-scheme: light) { :root:not([data-theme]) }`, and `primaryColorDark` / `bgColorDark` to `[data-theme="dark"]` and `@media (prefers-color-scheme: dark) { :root:not([data-theme]) }`, preventing light-only color overrides from leaking into dark mode while supporting no-JS browsers.

## [2.1.2] - 2026-10-23

### Fixed
- **Footer social link labels (`footer.html`)**: removed the `| title` filter from `.Site.Params.socialIcons` link text so names are rendered exactly as written in site configuration.

### Documentation
- **Parameter reference (`README.md`)**: updated `logo` height description (`44px` on desktop, `36px` on mobile) and clarified `noindex` behavior (`noindex, nofollow` when set site-wide under `params`, and `noindex, follow` when set per page in front matter).

## [2.1.1] - 2026-10-20

### Added
- **Back to top button (`baseof.html`, `theme.js`, `style.css`, `icon.html`, `i18n/*`)**: added a floating scroll-to-top button (`#back-to-top` with an `arrow-up` inline SVG icon and localized `"Yukarı çık"` / `"Back to top"` labels) in the bottom-right corner that appears after scrolling `300px`, uses a passive `requestAnimationFrame` scroll listener, respects `prefers-reduced-motion: reduce`, expands to `44×44px` on touch screens, and hides in print view.

### Changed
- **Full-width header and footer bars (`header.html`, `footer.html`, `style.css`)**: expanded `.site-header` and `.site-footer` backgrounds (`--chrome-bg`), the `3px` top accent line, and horizontal borders across the full viewport width while aligning `.header-top`, `.header-bottom`, and `.footer-inner` to a shared `--chrome-width` (`56rem`) container framing the `46rem` reading column; configured `body` as a full-height flex column (`min-height: 100vh`) so the footer stays anchored to the bottom on short pages.

## [2.1.0] - 2026-10-17

### Added
- **Copy page link (`share-buttons.html`, `theme.js`, `style.css`, `icon.html`, `i18n/*`)**: added a copy-link box with a readonly permalink field and a one-click copy button (with visual and `aria-live="polite"` "Copied" / "Kopyalandı" feedback and HTTP fallback) inside the share section under posts, controlled by `params.ShowCopyLink` (enabled by default).
- **Mobile collapsible menu & inline accordion submenus (`header.html`, `style.css`, `theme.js`, `icon.html`, `i18n/*`)**: added a mobile menu toggle button (`#menu-toggle` with `menu` and `close` SVG icons) on screens `<= 640px` that expands navigation vertically and renders submenus as indented inline accordions (with progressive enhancement so navigation stays visible when JavaScript is disabled).
- **Structured data `publisher` (`head.html`)**: added `publisher` (`@type: "Organization"`, `name`, `url`, and `logo`) to the `BlogPosting` JSON-LD schema.

### Changed
- **Header, footer, and logo styling (`style.css`, `header.html`)**: added a subtle surface tint (`--chrome-bg`: `#f3f5f8` in light mode, `#141c28` in dark mode), a `3px` top accent bar on `.site-header`, internal hairline dividers between the brand/nav and social/copyright rows, and increased the logo height to `2.75rem` (`44px` on desktop, `36px` on mobile) and `.site-title` size to `1.375rem`.
- **Share network icon buttons (`share-buttons.html`, `icon.html`, `style.css`)**: replaced plain-text share links with `36×36px` (`44×44px` on touch screens) bordered monochrome inline SVG icon buttons (`bluesky`, `email`, `facebook`, `linkedin`, `mastodon`, `pinterest`, `reddit`, `telegram`, `whatsapp`, `x`) with `aria-label` and `title` attributes and accent hover states.
- **Table of contents desktop layout (`style.css`, `page.html`, `baseof.html`, `theme.js`)**: kept `.site-header`, `.site-footer`, and the post column strictly centered at `46rem` on all screens, and positioned the desktop sticky TOC in the right margin on screens `1280px` and wider while preserving the collapsible accordion above the post on phones and tablets.
- **Title accent bar (`style.css`)**: rotated the signature blue accent bar on `.post-header h1`, `.list-header h1`, and `.error-404 h1` from a horizontal line above the heading to a vertical bar on the left side of the heading.
- **Semantic HTML5 landmarks & headings (`home.html`, `list.html`, `taxonomy.html`, `term.html`, `404.html`, `share-buttons.html`, `page.html`)**: added `<h1 class="visually-hidden">` on the home page for proper heading hierarchy, converted `.list-header` containers to `<header>`, `.error-404` and `.share-buttons` to `<section>`, and marked empty post-navigation placeholders with `aria-hidden="true"`.
- **Tables**: removed the `.table-wrap:has(img)` figure override so tables containing images keep standard table styling.
- **Post list thumbnails**: `post-summary.html` now falls back to the first image in the page bundle when `images` is not set in front matter, matching `head.html`.
- **Image alt text**: `render-image.html` falls back to the image resource's `params.alt` or the page title when Markdown `alt` text is empty.

### Fixed
- **SEO & accessibility (`post-summary.html`)**: appended `<span class="visually-hidden">: {{ .Title }}</span>` to "Read more" links so each link has descriptive text for screen readers and passes Lighthouse's SEO `link-text` audit; added `tabindex="-1" aria-hidden="true"` and `alt=""` to the duplicate thumbnail link to prevent redundant focus stops and screen-reader announcements.
- **Active navigation indicator (`header.html`)**: menu items configured with `url` (without `pageRef`) now receive `aria-current="page"` when their URL matches `.RelPermalink` (including submenu items). Added explicit `width="44" height="44"` to the header logo image.
- **Theme color meta tags (`head.html`)**: updated `<meta name="theme-color">` values from the old v1.x palette (`#eef4f9` / `#070d18`) to the v2.0+ palette (`#fbfbfa` / `#0e131b`, or `bgColor` / `bgColorDark`).
- **404 page (`page-title.html`, `head.html`)**: localized the `<title>` tag on 404 pages via the `page_not_found` i18n key instead of Hugo's English default, and added `<meta name="robots" content="noindex, follow">` on 404 pages.
- **Embedded videos (`style.css`)**: added vertical margin (`2em 0`) and rounded corners to embedded `<iframe>` wrappers (such as Hugo's `youtube` shortcode) inside `.post-content`.
- **Post navigation (`page.html`)**: previous/next post links now use `.RelPermalink` consistently with the rest of the theme.

## [2.0.0] - 2026-10-16

### Changed
- **New visual design (calm editorial)**: the stylesheet was rewritten from scratch around a small token set: one neutral scale, one accent color (`#0369a1` light, `#7cc4f0` dark), 1px hairlines, 6/10px corner radii and no decorative shadows. The solid accent bar above page titles is the one mark kept from the brutalist design. Removed: thick borders, offset shadows, all-caps headings, the dot-matrix background, the tinted header band, amber tags and green quotes. Every text color pair meets WCAG AA in both modes (checked).
- **Reading typography**: article text at 18px with 1.75 line height in a 46rem column (~70 characters per line); headings in sentence case at weight 700; links with a thin offset underline.
- **Layout**: one 46rem column for header, lists, pages and posts; posts with a TOC use a 46rem + 15rem grid on wide screens. Post list entries are rows separated by hairlines with a 120px square thumbnail.
- **Icons instead of emoji**: metadata, language selector, theme toggle, submenu arrows, TOC chevron and post navigation use small inline monochrome SVG icons (`_partials/icon.html`, drawn for this theme). The theme toggle shows the mode it switches to.
- **Related posts**: a plain list of titles with dates instead of pill buttons; share links are quiet text links.
- **Image tables** (an image with a caption row written as a Markdown table) render like a figure: no borders, centered image, small caption.
- **Tags** are shown as written in front matter (Hugo would title-case them, e.g. `#Isletim-Sistemleri`).
- `primaryColor` / `primaryColorDark` now set `--link-color`, `--link-hover`, `--accent-bg` and `--accent-text`; the old button/card/footer variables are gone.
- Minified CSS: about 21 KB (was about 27 KB).
- `rss.xml` moved from `layouts/_default/` to `layouts/`, in line with the rest of the layout structure (same output).
- README rewritten for the new design, with every parameter, the front matter, images, taxonomies and file structure.

### Added
- `readingFont: "serif"` parameter: article text in a system serif stack, no font download.
- `taxonomy.html`: `/tags/`, `/categories/` and `/authors/` list every term alphabetically with its post count on one page (they used to reuse the post-list card with a "Read more" link and were paginated).
- `_partials/page-title.html` and i18n keys `taxonomy_tags`, `taxonomy_categories`, `taxonomy_authors`: taxonomy index pages get a translated title ("Etiketler" instead of "Tags") in the heading and in `<title>`, unless they have their own `_index` file.
- `.visually-hidden` utility class.

### Fixed
- Link and image render hooks no longer end with a newline, which put a space between a link and the punctuation after it ("durumlar ,").

## [1.2.0] - 2026-10-14

### Added
- **Optimized Square Post Thumbnails**: Automatic 1:1 square WebP thumbnail rendering (`.Fill "280x280 webp q80"`) positioned on the right side of post summary cards and vertically centered (`align-items: center`), featuring zero-CLS explicit dimensions, async lazy loading, and broken-image protection.
- **Category Taxonomy Badges in Summaries**: Category badges (`📁 <category>`) rendered next to the post date badge on archive and homepage summary cards, styled cleanly without text underlines.
- **Tech-Editorial Single Post Header**: Redesigned post headers with clean editorial typography, blue accent lead bar, semantic metadata chips (author, publish date, reading time, categories), and dashed divider.
- **Desktop Floating Sticky Table of Contents (TOC)**: Responsive two-column layout (`.post-layout.with-toc`) featuring a sticky TOC sidebar on desktop with `IntersectionObserver` scrollspy active link highlighting, smooth scrolling, and mobile/tablet collapsible accordion (`<details class="post-toc-details">`).
- **Per-Post Opt-In TOC Logic (`toc: true`)**: Automated heading detection (`in .TableOfContents "<li"`) preventing empty TOC containers on posts without Markdown headings, governed by global `params.showtoc` master switch.
- **Focused 850px Reading Layout & 1160px Framework**: Unifies `.site-header` and `.site-footer` across the site at 1160px, while centering article bodies, static pages, and the homepage post list at an optimal 850px reading width.
- **Dedicated RSS Feed Template (`layouts/_default/rss.xml`)**: Scoped strictly to `mainSections` (`posts`), filtering out non-article pages (`pages/`) from the feed, sanitizing XML descriptions, and respecting custom `.Description` overrides.
- **Full i18n Translation Parity**: Verified 100% parity across all 22 translation keys between English (`i18n/en.toml`) and Turkish (`i18n/tr.toml`).

### Changed
- **Vivid Dual Color Palette**: Evolved the theme from monochrome into an eye-friendly, high-contrast dual-color palette:
  - **Light Mode**: Sky blue header (`#dbeafe`), crisp white cards with 10px ocean blue accent left bar (`#0284c7`), high-contrast action buttons, soft metadata chips, amber tags (`#fef3c7`), and midnight slate footer (`#0f172a`).
  - **Dark Mode**: Luminous midnight navy header (`#0f1d33`), deep ocean card surfaces (`#112238`), cyan action buttons (`#38bdf8`), and emerald blockquotes.
- **Post Summary Card Layout**: Flexbox container updated to `align-items: center` for clean vertical alignment between text and square thumbnail.

### Fixed
- **WCAG 2.1 AA Contrast Ratios**: Tuned light and dark palette contrast ratios across buttons, pagination, table headers, tag borders, and syntax highlighting tokens (achieving ≥4.5:1 text contrast and ≥3:1 UI component contrast).
- **Missing Image Handling**: Prevented broken image tags when a post's front matter `images` filename contains typos or refers to missing local files.
- **Table of Contents State & Accessibility**:
  - Restored interactive chevron and toggle capability on desktop viewports.
  - Added `matchMedia` listener in `theme.js` to automatically re-open the TOC when resizing from mobile to desktop.
  - Restored keyboard focus indicator (`:focus-visible`) on TOC summary toggle and audio player elements.
- **Share Link Title Encoding**: Fixed string replacement bug in `share-buttons.html` where post titles were converted to `+` in query strings.
- **Mobile Dropdown Alignment**: Unified placeholder dropdown menu items (`url: "#"`) into a single accessible button element, eliminating touch-target gaps and baseline misalignments.
- **Structured Data (JSON-LD)**: Fixed double-escaping in JSON-LD output and stripped site title suffix from `headline`.
- **Reduced Motion Support**: Disabled smooth scrolling when `prefers-reduced-motion: reduce` is detected.

## [1.1.0] - 2026-10-11

### Added
- `extend_head.html` and `extend_footer.html` hook partials (empty by default) to extend the theme without modifying core templates.
- No-JS dark mode: `prefers-color-scheme` fallback when `defaultTheme` is `auto`.
- `video`/`audio` shortcodes: MIME type detected from the file extension, `poster`, `playsinline`, accessible `title`, and error handling on missing `src`.
- `startYear` parameter: footer renders copyright range (`© startYear–currentYear`).
- `.gitignore`, `website` i18n translation key.
- Comprehensive README documentation with configuration reference, authors taxonomy guide, and shortcode usage.

### Changed
- Requires Hugo 0.165.0 or newer.
- Migrated to Hugo's current layout conventions: `_default/*` moved to `layouts/` (`single.html` is now `page.html`, `index.html` is now `home.html`), `partials/` is now `_partials/`, `shortcodes/` is now `_shortcodes/`, `_default/_markup/` is now `_markup/`. Pagination uses `partial "pagination.html"`.
- CSS: removed the unused `.meta-color` rule and redundant dark-mode overrides; reduced `!important` from 42 to 12 declarations; moved the dropdown heading styles into the navigation section.
- Blockquotes: `white-space: pre-line` now applies to paragraphs only (prevents stray blank lines in unminified output).
- Tag names are no longer lower-cased with Go's `lower` (which breaks for Turkish `İ`); CSS `text-transform` handles it per language.
- Footer: RSS link no longer opens in a new tab.
- Documented Google Analytics consent requirements (GDPR/KVKK) via `extend_head.html`.
- List cards prefer front matter `description` over the auto-generated summary.
- `primaryColor` / `primaryColorDark` now drive all accent variables (table headers, active pagination, footer hover, footnotes).
- Image render hook: `alt` attribute uses `.PlainText`, first image loads eager with high priority, GIFs pass through without WebP conversion.
- Author profile page "Website" label is localized.
- `hreflang` uses `.Language.Locale` instead of deprecated `.Language.LanguageCode`.
- Related posts are scoped strictly to `mainSections`; documented required `related` configuration indices.
- Footnote references use `--accent-text` (AA contrast on light mode).
- Dropdown toggle has increased touch target size (24px minimum, 44px on touch devices).

### Fixed
- Share buttons: `mailto:` and other networks now encode spaces as `%20` instead of `+`.
- Related posts: fixed issue where default Hugo indices (`keywords`, `date`) prevented tag-only posts from matching.
- Accessibility: language button accessible name contains visible label; removed incorrect `aria-haspopup`, added `aria-controls`; submenu toggles no longer duplicate link names (new `submenu` i18n key).
- Translated leftover Turkish comments in `head.html` to English for international consistency.

## [1.0.2] - 2026-10-10

### Added
- JSON-LD structured data (`BlogPosting`) to `head.html` for search engine Rich Snippets.

### Changed
- Re-architected dropdown navigation for improved accessibility: separated parent page link (`<a>`) and dropdown toggle (`<button>`) into `.menu-item-heading` wrapper.
- Unified hover state for dropdown menu items (`.menu-item-heading`) in CSS.
- Enhanced `theme.js` logic for mobile split-button navigation: placeholder parent links (`url: "#"`) trigger dropdown toggle on tap.
- Upgraded `hreflang` tags to use full `LanguageCode` (e.g., `tr-TR`) with self-referencing links on all pages.
- Adjusted `.dropdown-toggle` touch target sizes in CSS for mobile usability.
- Translated inline Turkish comments in example configs to English.
- Exposed previously undocumented theme parameters as commented defaults in configuration templates.

### Fixed
- Fixed JavaScript `ReferenceError` where `.Site.Params.defaultTheme` was unquoted during FOUC-prevention script execution in `head.html`.
- Prevented build panic when `.Site.Params.images` was set to an empty array by adding an array length check.
- Fixed visually disconnected hover states on dropdown links by applying padding uniformly to the wrapper.

## [1.0.1] - 2026-10-10

### Fixed
- Menu items with `url: "#"` stay `#` (preventing unwanted rewrite to `/tr/#`).

## [1.0.0] - 2026-10-10

### Added
- `hreflang` alternates with `x-default`, RSS discovery link, `noindex` parameter, `color-scheme` meta.
- Correct `og:locale` (`tr_TR`), `twitter:card` fallback to `summary` without an image.
- Accessibility: skip link, `:focus-visible`, `aria-current`, `aria-pressed`, `aria-expanded` on submenus, labelled navigation, decorative emoji hidden from screen readers, `prefers-reduced-motion`, and contrast improvements.
- `render-table` hook for horizontally scrolling tables, print styles, and `shareNetworks` parameter.
- Initial theme documentation, LICENSE, and archetypes.

### Changed
- Requires Hugo 0.158.0+; removed deprecated `.Site.LanguageCode`, `.Site.Languages`, and `.Language.LanguageName`.
- Google Analytics is opt-in (`enableGoogleAnalytics: true`).
- Header and post summary hover transition jitter eliminated.
- Modularized `post-summary`, `date`, and `share-buttons` partials.

### Fixed
- Build no longer fails on SVG images in page bundles (`render-image` hook).
- Images capped at 1700px width, converted to WebP with `width` and `height`.
- Light mode code blocks contrast fixes and Chroma syntax styling.
- Localized related posts heading (`related_posts` i18n key).
- Dates localized per language (`time.Format`).
- Internal markdown links maintain language prefix; unsafe link protocols blocked.
- Color parameters no longer conflict with dark mode.
