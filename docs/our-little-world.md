# Our Little World — public review edition

[Open the demo](https://eslamealsaed79-tech.github.io/demos/our-little-world/) · [Read the case study](https://eslamealsaed79-tech.github.io/work/our-little-world/)

A bilingual scrapbook for memories, letters, places and keepsakes. Islam defined the product direction, guided AI-assisted implementation, reviewed the experience and iterated on the results.

## What a visitor can review

- A working browser demo, without an account or invitation.
- Fictional Sami and Nour profiles, sample memories, letters and illustrated keepsakes.
- Arabic / English navigation, local editing, search, favorites and trash / restore.
- Desktop and mobile layouts, case-study decisions and actual application captures.
- The built demo files in [`showcase/demos/our-little-world/`](../showcase/demos/our-little-world/), plus the portfolio build code and font licenses.

The personal application's editable source and archive are private. This repository contains the public runtime export, not that source repository or a production account invitation.

## A short test drive

1. Open the demo. Use the globe button or Settings to switch language.
2. Browse Our Storybook and open a sample memory.
3. Create an invented memory, reload, then move it to Trash and restore it.
4. Explore Letters for You, Our Little Atlas and Our Little Cinema in the keepsake box.
5. Open the demo in a separate browser profile: your edits will not appear there.

## How the public edition is isolated

- The entry point always selects the demo repository; production service objects are disabled in this export.
- Text and settings use namespaced browser storage. Added images use browser-local IndexedDB. Demo illustrations load from this site.
- No production credentials, archive configuration, personal memories or source maps are included.
- Push registration, service workers and external music / cinema metadata lookups are disabled. Manual entry remains available.
- The browser content policy allows same-origin assets and local image blobs, while blocking external data connections, embeds and form submissions.
- External reference links open only when selected. Ordinary hosting requests still go to GitHub Pages; “browser-only data” describes journal content storage, not anonymous internet hosting.

Use invented content. Browser storage is not a secure personal archive and may be cleared; scripts on the same origin can access it. Sharing a demo URL does not share a locally created entry with another visitor. A demo export downloads only that browser's fictional data and edits.

## Architecture and scope

React / TypeScript renders the bilingual interface. React Router manages pages, and the demo repository implements local reads and writes. The same interaction model supports entries, linked media, settings and recovery flows. The original application's authenticated multi-user service and production media access are outside this public edition.

Portfolio verification covers anonymous desktop/mobile access, sample image decoding, local persistence and recovery, separate-browser state, exported demo content, network observations and artifact scanning. These checks apply to the public edition; they do not claim to audit the private production service or demonstrate live multi-user synchronization.

To serve the reviewed runtime locally, clone this portfolio repository and follow the root README's build, check and preview commands. Rebuilding the private application itself is not part of this repository.
