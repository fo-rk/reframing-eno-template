# Reframing — Eno website template

An ordinary static Astro project. Requires Node 22.12+ or 24+.

```sh
bun install
bun run build
```

Host the contents of `dist/` on any static host. Eno replaces `src/data/pages.json` and `src/data/site.json` with an approved public-content snapshot. Pages are an Astro content collection; edit `src/layouts/Layout.astro` or add normal Astro components. Colours come from the project's Style settings.

The publishing image already contains the pinned Astro dependencies. Changing dependencies requires updating that image. No package install happens during a publish.

The exported `template/` folder contains the exact source used for the last build. Project content and media belong to their respective owners; this template grants no rights over them. See the site's OWNERSHIP.md.
