# timonevers.com

My personal site. Plain HTML/CSS/JS: no framework, no build step.

```
public/
  index.html   ← all content (about, projects, contact)
  style.css    ← colors live at the top under "tokens"
  script.js    ← theme toggle + the jump-shot animation
  favicon.svg
```

## Editing

- **Add a project:** in `public/index.html`, copy one `<a class="project">` block
  inside the projects section and change the link (`href`), title, text and tags.
- **Change colors:** edit the variables at the top of `public/style.css`
  (`:root` = light mode, `:root[data-theme="dark"]` = dark mode).
- **Contact links:** replace the placeholder email / GitHub / LinkedIn in the contact section.

## Run locally

```powershell
python -m http.server 8080 --directory public
```

Then open http://localhost:8080.

## Deploy to Cloudflare

### Option A: connect a GitHub repo (auto-deploys on every push)

1. Push this folder to a GitHub repository.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, pick the repo.
3. Build settings: Framework preset **None**, build command **empty**, build output directory **`public`**.
4. Deploy. You get a `*.pages.dev` URL.

### Option B: upload directly from your machine

```powershell
npx wrangler pages deploy public --project-name timonevers
```

(The first run asks you to log in to Cloudflare in the browser.)

### Connect the domain

In the Pages project → **Custom domains** → **Set up a custom domain** → enter `timonevers.com`
(and optionally `www.timonevers.com`). Since the domain is registered at Cloudflare, the DNS
records are created automatically. HTTPS is issued within a few minutes.
