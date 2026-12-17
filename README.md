# Urvish Trivedi · personal site

Static site for GitHub Pages: React + Vite, styled with the [Astryx](https://github.com/meta/astryx) design system (a custom ivory and yellow theme in `src/theme.ts`). The interactive pick-and-place humanoid in the hero is a [Hairline](https://github.com/avegancafe/claude-plugin-hairline) figure.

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

1. Add a file `public/CNAME` containing just the domain, e.g. `www.example.com`.
2. At your registrar, add DNS records: a `CNAME` for `www` pointing to `udt155.github.io`, and for the bare domain four `A` records to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.
3. In **Settings → Pages**, enter the domain and tick **Enforce HTTPS** once the certificate is issued.

Paths are relative (`base: './'` in `vite.config.ts`), so nothing else changes.
