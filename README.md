# Wartooth Collectibles

Public hub for Wartooth Collectibles, an independent Pokémon TCG shop in Lufkin, Texas. The site points collectors to the eBay store and Instagram, and publishes evergreen collector guides.

Official links live in `src/data/platforms.ts`. Add a future storefront by appending one object with a real URL. Pages, the footer, and structured data all read that list.

The production address lives in one constant, `configuredSiteUrl` in `src/lib/site.ts`. The GitHub Pages project site is `https://moseswartooth.github.io/wartooth-collectibles/`. To move to a custom domain at the site root, change that constant to `https://example.com/` and rebuild.

```bash
npm run build
npm start
```

`npm run build` writes the static site to `docs/`, including `docs/.nojekyll`. GitHub Pages should publish the `main` branch from the `/docs` folder. No Actions workflow is required.

`npm start` serves `docs/` under the configured base path on port 4173, or on `PORT` when that variable is set.
