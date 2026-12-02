# timonevers.com

My personal site. Plain HTML/CSS/JS: no framework, no build step.

```
public/
  index.html    ← all content (about, projects, contact) + meta/preview tags
  style.css     ← colors live at the top under "tokens"
  script.js     ← theme toggle + the jump-shot animation
  favicon.svg
  og-image.png  ← 1200×630 preview image for links shared in WhatsApp, LinkedIn, …
  robots.txt    ← lets search engines in, points to the sitemap
  sitemap.xml   ← list of pages for Google
wrangler.jsonc  ← Cloudflare config: which folder to serve + the custom domains
```

## Editing

- **Add a project:** in `public/index.html`, copy one `<a class="project">` block
  inside the projects section and change the link (`href`), title, text and tags.
- **Change colors:** edit the variables at the top of `public/style.css`
  (`:root` = light mode, `:root[data-theme="dark"]` = dark mode).
- **Contact links:** in the contact section of `public/index.html`. Use
  `contact@timonevers.com` for email, not a personal address (see [Email](#email)).
- **Change the site description:** update `<meta name="description">` and the
  `og:` tags in the `<head>` together, so search results and link previews match.

## Run locally

```powershell
python -m http.server 8080 --directory public
```

Then open http://localhost:8080.

## Deployment

The site runs as a **Cloudflare Worker with static assets**: Cloudflare serves the
files in `public/` as they are, with no build step. `wrangler.jsonc` holds the setup:

- `assets.directory`: `./public` is the folder that goes online. Anything outside
  it (README, config, `.claude/`) is never served.
- `routes`: `timonevers.com` and `www.timonevers.com` as custom domains. Cloudflare
  manages the DNS records and HTTPS certificates for these automatically.
- `workers_dev: false` and `preview_urls: false`: no extra public copies of the site
  on `*.workers.dev` addresses.

### Normal workflow: push to `main`

The GitHub repo is connected to the Worker (Cloudflare dashboard → **Workers & Pages**
→ `timonevers` → **Settings** → **Build**). Every push to `main` deploys automatically;
the live site updates within a minute or two.

```powershell
git add -A
git commit -m "Describe the change"
git push
```

### Manual deploy from your machine

Only needed if the GitHub connection is ever broken:

```powershell
npx wrangler deploy
```

The first run asks you to log in to Cloudflare in the browser.

## Email

`contact@timonevers.com` is set up with **Cloudflare Email Routing** (dashboard →
`timonevers.com` → **Email** → **Email Routing**). It only *forwards* incoming mail to
my personal inbox; it can't send. Replies go out from the personal address.

The MX/TXT records Email Routing added only affect email, not the website.

## Search & link previews

- **Google:** register `timonevers.com` in Google Search Console as a Domain property
  (verified via Cloudflare DNS) and submit `https://timonevers.com/sitemap.xml` under
  **Sitemaps**. After big changes, use **URL Inspection → Request indexing** to speed
  things up.
- **`sitemap.xml`:** update `<lastmod>` when the content changes meaningfully. If a
  new page is ever added, add a `<url>` entry for it.
- **Link previews:** controlled by the `og:` tags in `index.html`. WhatsApp and
  LinkedIn cache previews; LinkedIn's Post Inspector refreshes them.
- **Canonical URL:** `https://timonevers.com/`, so `www.` and the bare domain count
  as one site.

## Security

- No secrets belong in this repo; the site needs none. Cloudflare login happens in
  the browser, not via tokens in files.
- Keep two-factor authentication on for both Cloudflare and GitHub: whoever controls
  those accounts controls the site and the domain.
