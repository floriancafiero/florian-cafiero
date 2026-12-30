# Florian Cafiero — academic website

First draft of a multilingual, static website using Astro and the original Distill CSS.
The English, French and Italian pages use a common structure with localized routes,
navigation and content. Media and institutional expertise have separate pages.

## Preview locally

Node.js 24 recommended (minimum 22.12).

```sh
npm ci
npm run dev
```

Open the URL printed by Astro, at `/florian-cafiero/`. To verify the production build:

```sh
npm run build
npm test
npm run preview
```

## Edit

- `src/content/site.ts` — navigation, research areas, publications, teaching, supervision, resources and localized copy.
- `src/content/academic.ts` and `communications.json` — teaching details, conference and invited-talk archive, major public forums, visiting positions, scientific service, and earlier supervision.
- `src/content/media.ts` and `media-links.json` — multilingual press syntheses and migrated source links.
- `src/content/research.ts` — multilingual thematic syntheses and source credits for research figures.
- `src/pages/[lang]/[...page].astro` — page structure for each language.
- `src/layouts/SiteLayout.astro` — shared header, footer and metadata.
- `src/site.css` — site-specific design layer.
- `public/vendor/distill/` — original open-source Distill styles; keep them intact.

The default entry point redirects to English; the language selector preserves the
current section. The compact bibliography groups references by publication type and
uses the `featured` flag for selected major works. The Academic activity page preserves
the conference history, major forums, research visits and academic service in responsive columns. HAL links to the full
bibliography. Legacy media URLs and moved scientific-archive anchors redirect to their
new destinations.
The source material is the existing personal website and the Digital Humanities master's profile.
Verify the texts, affiliations, portrait permissions and publication metadata before deployment.

## Publish (after review)

The manual workflow under `.github/workflows/pages.yml` builds and tests the site before deployment.

1. In GitHub, open **Settings → Pages**, choose **GitHub Actions** as the source.
2. In **Actions**, select **Deploy website to GitHub Pages → Run workflow** on the default branch.
3. After successful deployment, open https://floriancafiero.github.io/florian-cafiero/.

This is intentionally not an automatic deployment on every push. The original Google
Sites website is untouched. The production URL and base path can be customized in
`astro.config.mjs`.

See [third-party notices](THIRD_PARTY_NOTICES.md) for Distill's license and the content sources.
