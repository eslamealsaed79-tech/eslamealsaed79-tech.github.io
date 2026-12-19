# Islam Elsaied · selected work

A lightweight, English portfolio for an AI-assisted product builder. Includes case studies, real demos and selected-work pages tailored to different roles. It describes product direction and AI assistance explicitly and distinguishes personal concepts from client work.

The portfolio itself uses semantic HTML and self-hosted CSS/fonts with a small Node build script and no client framework or analytics. Existing event runtimes and the isolated journal demo are separate experiences.

## Run

Node.js 22 or newer. No package installation is required for the portfolio build.

```sh
npm run build
npm run check
npm run preview
```

Open http://127.0.0.1:4180. Production hosting is a GitHub Pages user site at the origin root; this preserves the exported event routes. The GitHub Actions workflow checks the assembled artifact before deploying.

## Project boundaries

`content/` contains public project descriptions. `site/` contains portfolio styling and icons. `showcase/` holds only reviewed runtime exports, screenshots, font licenses and public CVs. `tools/` assembles and checks the public artifact. Case study pages explain each project's current limitations and AI-assisted contribution.

The original event brief, acceptance records, private application source/configuration and personal archive data are not part of this repository. The journal demo has invented profiles, browser-only data and no production archive connection. Its PWA update registration is disabled for the portfolio export. Lost Phone links to the existing public preview rather than publishing a later branch.

[Our Little World public review notes](docs/our-little-world.md) explain anonymous access, supported journeys, local storage and the export's boundaries. The demo entry point always selects fictional data; production services, external metadata lookups and push registration are disabled. Its content policy blocks external data connections while allowing the site's sample images.

Project pages include locally composed covers and supporting captures from the actual demos. Poultry Detective's presentation captions are English; its live interface is Arabic. Supplied illustrative artwork and models are credited in the case studies and the site's Evidence & credits page.

No applications, private CV comparisons, applicant forms or credentials belong here. Do not infer that a public demo is an Arrived-native event or a complete production service.
