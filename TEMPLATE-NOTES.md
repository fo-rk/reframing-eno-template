# Template notes

## Shared project style — 7 December 2026

The approved pink (`#af2870`), pale green (`#def0b7`) and dark teal (`#104651`)
now live in Eno's shared Style settings, with Literata headings, DM Sans body
text and square controls. The participant app and this template consume the
same identity CSS and font files. Colours are no longer overridden here.
The Fredoka wordmark remains part of the logo artwork.

The `?debug=1` controls are temporary browser-session overrides only.

## Homepage feature — 4 December 2026

Logo and intro/navigation stay stacked in the left column. The featured item occupies the upper-right two columns, with its image beside its title. Supporters and partners fill the lower-right area. On mobile these stack in reading order.

Choose the Featured item in Eno Website Settings. The template reads `site.featured` (title, href, image, excerpt); its image comes from an image field or the first image in the item's content. Visualising is selected in the Reframing design draft. The site remains private and changes still require Publish for a public export.

## Website menu

Website Settings now owns the navigation array in the website design block. Each item stores a page reference, optional placement-specific title, and an ordered children array. Blank titles use the current page title. References resolve to the page's current route; unavailable or unpublished pages are omitted from public output. An explicit empty menu stays empty. Existing migration labels remain as defaults until edited.

The template consumes `site.navigation`: `{label, href, children: [{label, href, children: []}]}`. Subpages appear indented below their parent. Saving updates the draft and local preview; public export still requires Publish.

## Public entry links

Visualising's family-story links are authored as Public entry blocks in Eno page content. The template does not append entries based on route or category. Each block resolves its selected public entry to the current alias and URL; unavailable entries render no link.
