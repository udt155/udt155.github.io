# Urvish Trivedi · personal site

Static site for GitHub Pages: React + Vite, styled with the [Astryx](https://github.com/meta/astryx) design system (a custom ivory and yellow theme with light and dark modes, in `src/theme.ts`). The interactive pick-and-place humanoid in the hero is a [Hairline](https://github.com/avegancafe/claude-plugin-hairline) figure.

## Edit the content

Everything the site says is in `src/content.ts`: profile, links, projects, publications, experience, awards, skills. Edit it, commit to `main`, and the GitHub Action rebuilds and redeploys.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
```

## Humanoid figure

- Source: `figure-src/humanoid.js` (Hairline figure format). `figure-src/arm.js` is the earlier single-arm version.
- Built page: `public/figure/humanoid.html`. Rebuild it with the Hairline plugin's `build.mjs figure-src/humanoid.js` and copy `hairline-humanoid.html` over it.

## Deploying

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions** once.

## Custom domain (later)

1. Buy the domain from any registrar (Cloudflare, Porkbun, Namecheap, Google/Squarespace, GoDaddy).
2. At the registrar's DNS settings, add:
   - four `A` records for the bare domain (`@`): 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - optionally four `AAAA` records for `@`: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - one `CNAME` record for `www` pointing to `udt155.github.io`
3. On GitHub, in the repo's **Settings → Pages → Custom domain**, enter the domain and save. (With the Actions deploy used here, no CNAME file is needed.)
4. Recommended: verify the domain under your GitHub profile **Settings → Pages**, so nobody else can claim it.
5. Once DNS has spread (minutes to a few hours), tick **Enforce HTTPS**.

Paths are relative (`base: './'` in `vite.config.ts`), so nothing in the code changes.
