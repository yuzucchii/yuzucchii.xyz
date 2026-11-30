<script lang="ts">
	import PostPage from '#lib/components/PostPage.svelte';
	import { getPost } from '#lib/posts.ts';

	const post = getPost('how-this-site-is-built');
</script>

<PostPage {post}>
	<p>
		This site is a handful of files. There's no server behind it, no database, no CMS and no cookies. Every page
		exists before anyone asks for it, and the hosting does nothing but hand those files out. That was the whole
		brief, and every decision below follows from it.
	</p>

	<h2>Design first, code last</h2>
	<p>
		The design came in three steps, each reviewed before the next: tokens, then components, then pages. Code came
		after all three.
	</p>
	<ul>
		<li>
			<strong>Tokens</strong> are the decisions: colours, type, spacing, corners. Lime on earthy grounds. Zilla Slab
			for words, because I like slab serifs and the site should sound like a person, and Martian Mono for numbers
			and labels. Crisp corners everywhere, with circles kept for people. It all fits in 105 lines of CSS custom
			properties, with a light and a dark set.
		</li>
		<li>
			<strong>Components</strong> are plain CSS classes, all prefixed <code>yz-</code>: buttons, links, the nav, the
			footer, stats, tags, the carousel. No component library, no utility framework.
		</li>
		<li>
			<strong>Pages</strong> only arrange components. The CSS that belongs to the site rather than to the design system
			is 14 lines.
		</li>
	</ul>
	<p>
		Most sites go the other way: pages get built and a design system is pulled out of them later, half-finished.
		Doing it in this order means the code has nothing left to decide. It only puts things where the design already
		says they go.
	</p>

	<h2>Static, all the way down</h2>
	<p>
		The site is SvelteKit 3 with Svelte 5 and TypeScript, on the static adapter. Every route is prerendered at build
		time, including the ones that don't look like pages: the RSS feeds, the sitemap and <code>llms.txt</code> are
		endpoints that run once during the build and are written out as files.
	</p>
	<p>
		It's hosted on Cloudflare Workers, but there's no Worker script, only static assets. Cloudflare serves the files
		in <code>build/</code> on my domain, gives any unknown path the 404 page with a real 404 status, and tidies
		trailing slashes. The <code>workers.dev</code> address and preview URLs are off, so the site exists at one address
		only.
	</p>
	<p>
		With no server there's nothing to patch, nothing to scale and nothing to break at three in the morning. A deploy
		is a build and an upload.
	</p>

	<h2>Fast without trying</h2>
	<ul>
		<li>
			All of the CSS is inlined into every page, so the browser never waits on a stylesheet before it can paint.
		</li>
		<li>Fonts are self-hosted. The page never talks to a font CDN.</li>
		<li>
			A page is about 18 to 22 KB of HTML over the wire, and the whole site ships about 53 KB of JavaScript,
			compressed.
		</li>
		<li>
			It works with JavaScript off. The carousel becomes a row you scroll sideways, and the controls that need a
			script, like the theme switch and the copy button, stay out of the way.
		</li>
	</ul>
	<p>
		The theme gets the same care. A few lines of inline script run before the first paint, read your choice (light,
		dark or your system's), and set it on <code>&lt;html&gt;</code>. That means no white flash before the dark theme
		loads.
	</p>

	<h2>The build is the test suite</h2>
	<p>
		A personal site has no QA team, so the build is strict on purpose. Prerendering follows every link and every
		image, and it fails the build when one goes nowhere:
	</p>
	<ul>
		<li>A link to an anchor that doesn't exist fails the build.</li>
		<li>
			A missing image fails the build. One script makes every screenshot at 1280, 1920 and 2880 pixels wide, and the
			prerender follows each <code>srcset</code>.
		</li>
		<li>Type errors are caught by <code>svelte-check</code> before I deploy.</li>
	</ul>
	<p>If it builds, nothing on it is broken. That's the only guarantee I need from it.</p>

	<h2>Generated, not maintained</h2>
	<p>Anything that can drift out of date is computed during the build instead of written by hand.</p>
	<ul>
		<li>
			The posts are one list in one TypeScript file. The blog page, the RSS feeds, the sitemap and
			<code>llms.txt</code> all read from it, so a new post shows up everywhere at once. The posts themselves are
			plain HTML.
		</li>
		<li>
			The site is in English and Spanish. Each page's words live in one file, both languages side by side, and
			TypeScript won't build if the Spanish is missing anything.
		</li>
		<li>
			The footer says when the site was built and from which commit. The date is the day in Colombia, where I make
			it.
		</li>
		<li>
			The QR code on the contact page is computed ahead of time and saved as a list of dots. The page draws those
			dots and nothing else, so it ships no QR library.
		</li>
	</ul>

	<h2>No cookies, no trackers</h2>
	<p>
		There's no analytics and no consent banner, because there's nothing to consent to. The pages set no cookies, and
		apart from one exception they load nothing from anywhere else.
	</p>
	<p>
		The exception is deliberate: my tuita posts. Tuita is a small social site, and I wrote its embed feature so that
		my posts could live here too. Even then, the site doesn't load tuita's script. The frame reports its own height
		with <code>postMessage</code>, the page listens and resizes it, and the theme rides along in the frame's URL so it
		matches the page. The embeds are anonymous: they set no cookies and carry no account.
	</p>

	<h2>Boring dependencies</h2>
	<p>
		The project has twelve dependencies, and all of them are build-time tools. What reaches the browser is their
		compiled output. Each is pinned to an exact version, and the package manager refuses any release less than
		fourteen days old, including dependencies of dependencies. A compromised package usually gets caught within days,
		and I'd rather it be caught before it reaches me.
	</p>

	<p>
		None of this is exotic. Static files, strict builds and fewer moving parts are old ideas. What's rare is a site
		that holds to them all the way, and since this one is mine, it does.
	</p>
</PostPage>
