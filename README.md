# timonevers.com

Source code for [timonevers.com](https://timonevers.com), my personal portfolio site. It gives a short introduction, a selection of projects I've worked on, and ways to get in touch.

## Overview

The site is deliberately simple: hand-written HTML, CSS and JavaScript, with no framework, no dependencies and no build step. That keeps it fast, easy to maintain and straightforward to host.

**Features**

- Responsive single-page layout (About, Projects, Contact)
- Light and dark themes that follow the system setting, with a manual toggle that is remembered between visits
- No flash of the wrong theme on load
- Accessible markup: semantic sections, skip link and labelled controls
- An SVG animation in the hero section: a basketball jump shot that follows real projectile motion

## Project structure

```
public/
  index.html    Page content and markup
  style.css     Styles; design tokens (colors, spacing) are defined at the top
  script.js     Theme toggle, header behavior and the hero animation
  favicon.svg
wrangler.jsonc  Cloudflare deployment configuration
```

## Running locally

Any static file server works. For example, with Python:

```powershell
python -m http.server 8080 --directory public
```

Then open <http://localhost:8080>.

## Deployment

The site is served as static assets on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/). The configuration in `wrangler.jsonc` points at the `public/` directory and binds the `timonevers.com` and `www.timonevers.com` custom domains.

To deploy:

```powershell
npx wrangler deploy
```

## Contact

Feel free to reach out through the links on [timonevers.com](https://timonevers.com).
