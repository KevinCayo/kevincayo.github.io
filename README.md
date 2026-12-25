# Kevin Cayo | Professional Portfolio

Technical Product Management · Cloud Infrastructure · AI · Fintech

This repository hosts a single personal portfolio homepage linking three complementary sections.

- [Professional Portfolio](professional/index.html): a 21-slide career presentation with portrait, IBM Cloud case studies, and keyboard/slide navigation.
- [Technical Product Management](product-management/index.html): cloud infrastructure, product marketing, competitive intelligence, technical documentation, and interactive compute decision models.
- [AI & Fintech](ai-fintech/index.html): fictional portfolio simulator, AI bot implementation, market use cases, technical documentation, and product strategy.

## Open locally
Extract the archive and open the root index.html. Each section has a portfolio switcher and a return link to the main homepage.

## Publish at kevincayo.github.io
The authenticated username is KevinCayo. For a root GitHub Pages user site, name the repository `kevincayo.github.io` (lowercase). If you already created `kevincayo.pm.github.io`, rename it to the exact root-site repository name if you want the short user-site URL, or create the correctly named user-site repository separately. Do not delete existing files without backing them up.

Upload the *contents* of this archive to the repository root, not the ZIP or an extra nested directory. In repository Settings → Pages, use deploy from a branch, main, / (root). Confirm that the published URL works and click all three portfolio cards. The exact published URL depends on the repository name and Pages configuration.

## Run tests locally
```sh
(cd assets && node tests/test_theme.js)
(cd product-management && python -m unittest discover -s tests -v && node tests/test_lab.js)
(cd ai-fintech && python -m unittest discover -s tests -v && node tests/test_browser.js)
```
GitHub Pages hosts the static frontends, not the Python CLIs. Optional AI integrations run locally with API keys kept out of GitHub.

## Disclosure
Independent educational demos use fictional financial and infrastructure data. No confidential employer data, live brokerage orders, or real investment recommendations.

## Visual design
The website uses a consistent independent enterprise-style theme with IBM Plex Sans (SIL Open Font License), accessible blue/gray color tokens, and Lucide line icons (ISC/MIT; license files in assets/licenses). The interface is a personal portfolio and does not represent an official IBM product. The slideshow images retain their original presentation design.

## Appearance themes
All portfolio pages support Light, Dark, and System appearance from the selector in the navigation bar. System follows the device's `prefers-color-scheme` setting; the selected preference is saved as `kc-appearance` in `localStorage` and shared across the portfolio pages and browser sessions. The early-loading `assets/theme.js` applies the saved setting before the page styles render, and `assets/theme.css` owns the shared color tokens and theme-specific component styles.

To maintain the appearance system, update shared colors in `assets/theme.css` and keep `assets/theme.js` included before page stylesheets on every HTML page. Check the homepage, portfolio sections, interactive labs, documentation, and slideshow in Light, Dark, and System modes after changing shared components.
