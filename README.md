# hoshinotatsuya.github.io

Engineering notes: production defects with reproductions, and the open-source packages that fix them.
Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Writing an article

1. Add `src/content/blog/<slug>.md` with the front matter from `src/content.config.ts`
   (`title`, `description`, `published`, optional `package`, `repo`, `tags` up to 4, `draft`).
2. `pnpm install && pnpm run build` — the build also runs `scripts/check-site.mjs` (one canonical link per page,
   no third-party scripts or images, RSS and sitemap present).
3. Push to `main`: the site is rebuilt and deployed.

## Cross-posting

The article on this site is the original. On Dev.to, Hashnode and Medium publish a copy with
`canonical_url: https://hoshinotatsuya.github.io/blog/<slug>/`, so search engines credit this site.

Text: CC BY 4.0. Code samples: MIT.
