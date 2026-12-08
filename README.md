# SwiftButter Website

Static marketing site for [swiftbutter.com](https://swiftbutter.com) — an AI website-building service for Australian local businesses.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Full single-page site (HTML, inline SVG dog logo, all sections) |
| `styles.css` | Responsive styles — yellow #FFD700, white, dark grey |
| `script.js` | EN/中文 language toggle, mobile nav, contact form → Formspree (mailto fallback) |
| `dog.svg` | OG image / standalone logo (yellow on yellow background) |
| `robots.txt` | Crawl policy + sitemap reference |
| `sitemap.xml` | Single-URL XML sitemap |
| `_redirects` | Cloudflare Pages redirect rule (`/ → /index.html 200`) |

## Local preview

Open the site in your browser directly from the filesystem:

```
open index.html
```

No build step or server is needed. All features (language toggle, nav, form) work from `file://`.

## Repo state

**No git remote has been added.** This repo is local only.

## Deploy to Cloudflare Pages via GitHub

**Step 1 — Create a GitHub repo**

Go to [github.com/new](https://github.com/new), create a new repo (e.g. `swiftbutter`), and copy its HTTPS URL.

**Step 2 — Add the remote and push**

```bash
git remote add origin https://github.com/YOUR_USERNAME/swiftbutter.git
git push -u origin main
```

**Step 3 — Connect Cloudflare Pages**

1. Log in to [dash.cloudflare.com](https://dash.cloudflare.com) and open **Workers & Pages**.
2. Click **Create application → Pages → Connect to Git**.
3. Authorise GitHub and select the `swiftbutter` repo.
4. Set the build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (root)
5. Click **Save and Deploy**.

**Step 4 — Custom domain**

After the first deployment:
1. In your Pages project, go to **Custom domains** and click **Set up a custom domain**.
2. Enter `swiftbutter.com`.
3. Follow the DNS instructions (add a CNAME record pointing to your Pages subdomain, or use Cloudflare's nameservers if the domain is already in Cloudflare DNS).

## Contact form

The contact form posts to **Formspree** (JSON API) at the real endpoint `https://formspree.io/f/xjyrkazg` (form ID `xjyrkazg`, receiving email `admin@swiftbutter.com`). If the POST fails, it falls back to opening a `mailto:admin@swiftbutter.com` with the same composed body — so the form never dead-ends.

The ID lives in exactly one place: the `FORMSPREE_ENDPOINT` constant at the top of `script.js`. If the form is ever recreated at [formspree.io](https://formspree.io) ("New Form", receiving email `admin@swiftbutter.com`), copy the new form ID from the endpoint it shows you (e.g. `https://formspree.io/f/abcdwxyz` → `abcdwxyz`) and replace `xjyrkazg` in that constant. Until a real ID is set, submitting the form skips the POST and goes straight to the mailto fallback, so the site stays usable out of the box.

## Owner contact

Jack Wei · [admin@swiftbutter.com](mailto:admin@swiftbutter.com) · [+61 430 599 896](tel:+61430599896)
