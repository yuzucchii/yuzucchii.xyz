# yuzucchii.xyz

yuzucchii's personal site: About (`/`), Portfolio, Blog and Contact, ported from the approved designs on the yuzucchii design system. It's a static SvelteKit 2 site (Svelte 5, TypeScript, `@sveltejs/adapter-static`): every route is prerendered to a file in `build/`, and it makes no third-party requests (fonts are self-hosted; no analytics or CDNs) except the tuita iframes on /blog and /contact (`TuitaEmbed.svelte`), which the site sizes itself from their `tuita:embed-size` messages instead of loading tuita's script.

## Run it

You need Bun 1.4 and Node 20.19+ or 22.12+ (Vite runs on Node). `bun run images` needs macOS, since it uses `sips`.

```sh
bun install
bun run dev        # http://localhost:5173
bun run check      # svelte-check
bun run build      # writes build/
bun run preview    # serves the build locally
```

`bunfig.toml` makes `bun add` write exact versions, and refuses any package version, transitive ones included, published less than 14 days ago.

## Where things are

- `src/routes/`: `+layout.svelte` (fonts, styles, skip link, Nav, `<main>`, Footer), `+page.svelte` (About), `portfolio/`, `blog/`, `contact/`, `404/` (becomes `build/404.html`), `+error.svelte`, and the generated `rss.xml`, `sitemap.xml` and `llms.txt`.
- `src/lib/styles/`: `tokens.css` (copied as is), `components.css` (the design system's `bundle.css` without its Google Fonts `@import`; every class starts with `yz-`) and `site.css` (the rules all four designs repeat).
- `src/lib/components/`: Nav, ThemeSwitch, Footer, Carousel, DuvetCard (the QR tile), CopyButton, TuitaEmbed (tuita's post and profile iframes), Seo (title, description, canonical, Open Graph, Twitter, JSON-LD), NotFound (the 404) and PostPage (a real post).
- `src/lib/duvet-screens.ts`: the carousel's slides. `src/lib/posts.ts`: the blog. `src/lib/site.ts`: site URL, links, the Duvet ID and the share image.
- `static/`: images, `robots.txt`, `_headers` (Cloudflare caching), favicons. `scripts/images.sh` makes the images; `assets/avatar.jpg` is the avatar's original.

Pages read their theme from `data-theme` on `<html>`. A small script in `src/app.html` sets it before first paint from localStorage `yz-theme` (`system`, `light` or `dark`; `system` by default, resolved with `prefers-color-scheme`), and ThemeSwitch updates and stores it. The footer's "Built" line takes the build day (in Colombia) and the short commit hash, or "local" when the checkout has no commits.

## Add a screenshot to the carousel

1. Put the originals in `../screenshots/duvet/`: `<name>-dark-bg.png` and `<name>-light-bg.png`, 3840×2400, sRGB.
2. Add a slide to `src/lib/duvet-screens.ts`, where it should appear: an `id`, `dark` and `light` (each the image's base name, such as `mac-chat-dark`, and its alt text) and a one-line `caption`. Eight slides at most; the counter and the bars follow the list.
3. Run `bun run images` (`SCREENSHOTS=/other/folder bun run images` for originals elsewhere). It makes each listed image 1280, 1920 and 2880 px wide in `static/images/duvet/`, after emptying that folder, and stops if an original is missing.
4. `bun run build`. The build fails if a listed image is missing, because the prerender follows every `srcset`.

The same script also remakes the avatar sizes, the favicons, Duvet's icon (from `../desktop-electrobun/icon.iconset/`, or `DUVET_ICON=…`) and the Open Graph image, `static/images/og.jpg` (the dark chat screenshot cropped to 1200×630).

## The Duvet code on /contact

The code on /contact is the Duvet code of `DUVET_ID` (`src/lib/site.ts`): the QR Duvet's apps show for a person, which holds their user ID and nothing else, drawn as the apps draw it (square dots in ink, eyes in Duvet's violet, the centre cleared for the avatar). A friend scans it with Duvet on their phone: Friends, then the scan button. Its dots are in `src/lib/duvet-code.ts`, which `bun run duvet-code` writes: run it after changing the ID. Its colours are the tokens `--duvet-qr-ink` and `--duvet-qr-eye`.

## Add a post

1. Add it to `all` in `src/lib/posts.ts`:

   ```ts
   { slug: 'why-duvet', title: "Why I'm building Duvet", summary: 'What Duvet is for, and what it will never do.', date: '2026-12-01' },
   ```

2. Create `src/routes/blog/<slug>/+page.svelte` and write the post in plain HTML. Prose styles paragraphs, `h2`/`h3`, lists, quotes, inline code and images:

   ```svelte
   <script lang="ts">
   	import PostPage from '$lib/components/PostPage.svelte';
   	import { getPost } from '$lib/posts';

   	const post = getPost('why-duvet');
   </script>

   <PostPage {post}>
   	<p>…</p>
   	<h2>…</h2>
   </PostPage>
   ```

3. Build. The post is listed on `/blog` and lands in `/rss.xml`, `/sitemap.xml` and `/llms.txt`.

The build fails on a link to an anchor that doesn't exist.

## Deploy to Cloudflare

Nothing has been deployed. Either way, the output is `build/`.

### Workers, static assets (`wrangler.jsonc`)

```sh
bun run build
bunx wrangler@4.162.0 login     # once
bunx wrangler@4.162.0 deploy
```

`wrangler.jsonc` serves `./build` with no Worker script. `not_found_handling: "404-page"` answers any unknown path with `build/404.html` and a 404 status; `html_handling: "auto-trailing-slash"` serves `/portfolio` from `portfolio.html` and redirects `/portfolio/` to it. To put it on yuzucchii.xyz, uncomment the `routes` entry (the zone must be on the same account). With Workers Builds (Git), the build command is `bun run build` and the deploy command `bunx wrangler deploy`. `static/_headers` caches `/_app/immutable/*` for a year.

### Pages

In the Cloudflare dashboard, Workers & Pages, create a Pages project from the Git repository with:

| Setting | Value |
|---|---|
| Framework preset | None (the SvelteKit preset expects `adapter-cloudflare`) |
| Build command | `bun install --frozen-lockfile && bun run build` |
| Build output directory | `build` |
| Root directory | (empty: the repository root) |
| Environment variables | `BUN_VERSION=1.4.4`, `NODE_VERSION=24`, `SKIP_DEPENDENCY_INSTALL=1` (the build command installs with Bun) |

Pages serves `build/404.html` for unknown paths with a 404 status, serves `/portfolio` from `portfolio.html`, and reads `_headers`. Add yuzucchii.xyz under the project's Custom domains. The footer shows the commit Pages built (from git, or `CF_PAGES_COMMIT_SHA`).

## Numbers to refresh by hand

Dated 28 Nov 2026 in the copy: 335,874 lines of code, 333 GitHub stars, 3,216 npm installs (21–27 Nov 2026).

No placeholder is left in the copy. Left out on purpose, for now: the "Listens to" and "Off screen" lines of About's short version, and the "People on Duvet" stat.

## Not in the approved designs

- The 404 page (`NotFound.svelte`) and the post page (`PostPage.svelte`), built from the Blog and Portfolio intros and the Prose component, and the skip link.
- With eight slides, the carousel's controls (440 px) don't fit the Duvet card on a phone, so the bars are hidden under 640 px wide; the buttons, the counter and the arrow keys still work.
- Between about 740 and 1060 px wide, "335,874" ran into the next stat, so the Duvet stats use a 14rem column minimum from 640 px up; the 1440 px layout is unchanged.
- Without JavaScript, the nav keeps its glass, the carousel scrolls sideways, and the theme switch, carousel buttons and copy button (which need a script) are hidden. The site is dark without JavaScript.
- The favicon and Apple touch icon are the avatar.
