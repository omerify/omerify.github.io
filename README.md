# omerify (`blog.omerify.com`)

> *Ne yaptığını biliyorsan; Yapma!* / *If you know what you're doing; Don't!*

**omerify** ([blog.omerify.com](https://blog.omerify.com/)) is the personal, minimalist, and multilingual technical publication and digital journal of **Ömer Serdar ÖREN**. Articles cover technology, software development, artificial intelligence, philosophy, digital minimalism, and everyday observations.

Turkish (`tr`) is the primary original language; English (`en`) provides translated articles and pages.

---

## Architecture & Features

* **Static Site Generator:** [Hugo](https://gohugo.io/) `v0.173.2` (unified binary)
* **Hosting & CI/CD:** Automatically built and deployed to **GitHub Pages** on every push to `main` via [GitHub Actions](.github/workflows/hugo.yaml) (`actions/deploy-pages`)
* **Theme:** [Lucidark](site/themes/lucidark/) `2.5.3` — a calm editorial light/dark theme built with system sans-serif fonts, one neutral palette with a single blue accent, responsive WebP images, sticky Table of Contents, and no third-party frontend frameworks
* **Multilingual Search:** Built-in client-side search (`Ctrl+K` / `⌘K` / `/`) powered by Hugo's native `site.SearchClient` with Turkish and English Snowball stemming
* **Privacy-First Media:** Click-to-load YouTube and Vimeo embeds with build-time cached preview images (no third-party requests until play is clicked)
* **SEO & Structured Data:** Canonical URLs, `hreflang` alternates (`x-default`), Open Graph / X cards, `BlogPosting`, `ProfilePage`, `WebSite`, and `BreadcrumbList` JSON-LD, and XML sitemap with `noindex` filtering
* **Machine-Readable / AI Outputs:** Static build-time endpoints defined under `site/layouts/`:
  * `/llms.txt`, `/tr/llms.txt`, `/en/llms.txt` — LLM discovery indices
  * `/llms-full.txt`, `/tr/llms-full.txt`, `/en/llms-full.txt` — full-text Markdown bundles of recent articles
  * `/<lang>/feed.json` — JSON Feed 1.1 streams
  * `/api/posts.json`, `/<lang>/api/posts.json` — structured JSON archive catalogs
  * `/<path>/index.md` — clean Markdown output for published articles and pages

---

## Repository Structure

```text
omerify.github.io/
├── .github/
│   └── workflows/
│       └── hugo.yaml            # GitHub Actions build & deploy workflow (Hugo v0.173.2)
├── site/
│   ├── archetypes/              # Default YAML content template
│   ├── assets/                  # Processed brand images & media assets
│   ├── content/
│   │   ├── authors/             # Author profiles (TR/EN)
│   │   ├── categories/          # Category titles, descriptions & translationKey links
│   │   ├── pages/               # Static pages (About, Contact, Privacy)
│   │   └── posts/               # Multilingual articles organized as Hugo Page Bundles
│   ├── layouts/                 # Site-level head extensions, robots.txt & AI/JSON templates
│   ├── static/                  # Static files (favicons, humans.txt, legacy media)
│   ├── themes/
│   │   └── lucidark/            # Standalone Lucidark 2.5.3 theme (MIT License)
│   └── hugo.yaml                # Primary Hugo site configuration
├── .gitignore
├── LICENSE                      # Split license (Content: All Rights Reserved / Code: MIT)
└── README.md
```

---

## Local Development

### Prerequisites

* [Hugo](https://gohugo.io/installation/) **`v0.173.2`** or newer (unified binary).

### Preview Locally

```bash
cd site
hugo server -D
```

Open `http://localhost:1313/` in your browser.

### Production Build

```bash
cd site
hugo --minify --cleanDestinationDir --gc
```

---

## Deployment

Deployment is fully automated via [`.github/workflows/hugo.yaml`](.github/workflows/hugo.yaml):

1. Push commits to the `main` branch (or trigger the workflow manually from the **Actions** tab).
2. GitHub Actions installs Hugo `v0.173.2`, restores the Hugo resource cache, builds `site/` with `--baseURL` set dynamically from `actions/configure-pages`, and deploys the artifact directly to GitHub Pages.

> **Note:** GitHub Pages serves static files directly without custom server-side rewrites. Features that require a reverse proxy (such as `Accept: text/markdown` content negotiation, custom HTTP `Link` / `Content-Signal` headers, or language-specific `/tr/404.html` and `/en/404.html` status routing—a root `/404.html` is published from the primary Turkish 404 page) are not active on GitHub Pages, though direct `.../index.md`, `llms.txt`, `llms-full.txt`, `feed.json`, and `api/posts.json` endpoints work normally.

---

## Copyright & License

This repository uses a **split license**. Please read [`LICENSE`](LICENSE) for the full terms:

* **Original Content & Media (`site/content/`, `site/assets/`, `site/static/`):** **All Rights Reserved** © 2008–2026 **Ömer Serdar ÖREN**. Original articles, translations, personal photos, recordings, and branding may **not** be copied in full, republished, or reused without prior written permission. Brief quotations with attribution and a link to the original post are permitted.
* **Third-Party Media & Quoted Works:** Third-party images, screenshots, archival/open-access visuals, and quoted excerpts included in posts for commentary, news, or informational purposes remain the property of their respective rights holders and original licenses (credited in captions or post text; no ownership is claimed). For attribution fixes or takedown requests, contact [omerify@gmail.com](mailto:omerify@gmail.com).
* **Theme, Templates & Site Code (`site/themes/lucidark/`, `site/layouts/`, `site/archetypes/`, `site/hugo.yaml`, `.github/workflows/`):** Licensed under the **MIT License** (see also [`site/themes/lucidark/LICENSE`](site/themes/lucidark/LICENSE)).

### Türkçe Özet

* **Özgün İçerik ve Medya (`site/content/`, `site/assets/`, `site/static/`):** **Tüm hakları saklıdır** © 2008–2026 **Ömer Serdar ÖREN**. Yazara ait özgün yazılar, çeviriler, kişisel fotoğraflar, ses kayıtları ve marka görselleri izin alınmadan bütünüyle kopyalanamaz veya başka yerde yeniden yayınlanamaz; kaynak ve bağlantı göstererek kısa alıntı yapılabilir.
* **Üçüncü Taraf Görseller ve Alıntılar:** Yazılarda yorum, haber, inceleme veya bilgilendirme amacıyla yer verilen alıntı görsellerin, ekran görüntülerinin ve arşiv/açık erişim materyallerinin hakları kendi yasal sahiplerine aittir (bunlar üzerinde telif iddiasında bulunulmaz ve bilinen kaynaklar yazı içinde/görsel altında belirtilir). Kaynak düzeltme veya kaldırma talepleri için [omerify@gmail.com](mailto:omerify@gmail.com) adresine ulaşabilirsiniz.
* **Tema, Şablonlar ve Yapılandırma Kodları:** **MIT Lisansı** altındadır. Ayrıntılar için [`LICENSE`](LICENSE) dosyasına bakabilirsiniz.

---

## Author & Links

* **Author:** Ömer Serdar ÖREN
* **Site:** [blog.omerify.com](https://blog.omerify.com/) · [www.omerify.com](https://www.omerify.com)
* **Contact:** [omerify@gmail.com](mailto:omerify@gmail.com)
* **Social:** [X](https://x.com/omerify) · [Instagram](https://www.instagram.com/omerify) · [YouTube](https://www.youtube.com/@omerify) · [GitHub](https://github.com/omerify) · [LinkedIn](https://linkedin.com/in/omerify) · [Mastodon](https://mastodon.social/@omerify) · [Bluesky](https://bsky.app/profile/omerify.bsky.social)
