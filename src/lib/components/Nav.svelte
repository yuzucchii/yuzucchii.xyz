<script lang="ts">
	import { page } from '$app/state';
	import { common } from '#lib/copy/common.ts';
	import { LANG_NAMES, langOf, localize, unlocalize } from '#lib/i18n.ts';
	import ThemeSwitch from './ThemeSwitch.svelte';

	const lang = $derived(langOf(page.url.pathname));
	const other = $derived(lang === 'en' ? 'es' : 'en');
	const t = $derived(common[lang]);

	const LINKS = [
		{ path: '/', key: 'about' },
		{ path: '/portfolio', key: 'portfolio' },
		{ path: '/blog', key: 'blog' },
		{ path: '/contact', key: 'contact' }
	] as const;

	// The page in the other language. The 404 and error pages have no twin, so they offer the other home page;
	// posts aren't translated, so a post offers the other language's blog.
	const here = $derived(
		page.error || page.route.id === '/404'
			? '/'
			: page.route.id?.startsWith('/[[lang=lang]]/blog/')
				? '/blog'
				: unlocalize(page.url.pathname)
	);

	// Glass only once content scrolls under the nav: the sentinel marks the top of the page.
	let glass = $state(false);
	let sentinel: HTMLDivElement;

	$effect(() => {
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) glass = !entry.isIntersecting;
		});
		observer.observe(sentinel);
		return () => observer.disconnect();
	});
</script>

<div class="sentinel" bind:this={sentinel} aria-hidden="true"></div>
<header class={['yz-nav', glass && 'yz-nav--glass']}>
	<div class="yz-nav__inner">
		<a class="yz-nav__mark title" href={localize('/', lang)}>yuzucchii</a>
		<nav class="yz-nav__menu" aria-label={t.navLabel}>
			<ul class="yz-nav__links">
				{#each LINKS as link (link.path)}
					<li>
						<a
							class="yz-nav__link"
							href={localize(link.path, lang)}
							aria-current={unlocalize(page.url.pathname) === link.path ? 'page' : undefined}>{t.nav[link.key]}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
		<!-- Not in the approved design: the same page in the other language, named in that language. -->
		<a class="yz-nav__link lang" href={localize(here, other)} hreflang={other} lang={other}>{LANG_NAMES[other]}</a>
		<ThemeSwitch />
	</div>
</header>

<style>
	/* Out of the flow at the very top of .page: it leaves the viewport as soon as the page scrolls. */
	.sentinel {
		position: absolute;
		top: 0;
		left: 0;
		width: 1px;
		height: 1px;
		pointer-events: none;
	}

	/* Not in the approved design, which had one language. Labels never break inside ("Sobre mí");
	   on a narrow phone the list wraps whole links instead. */
	.yz-nav__link {
		white-space: nowrap;
	}
	.yz-nav__links {
		flex-wrap: wrap;
	}
	/* On phones, the mark, the language link and the theme switch share the first row from 375px up. */
	@container (max-width: 639px) {
		.yz-nav__inner {
			column-gap: var(--space-8);
		}
		.lang {
			padding: 0 var(--space-8);
		}
	}
</style>
