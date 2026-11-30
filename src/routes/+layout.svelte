<script lang="ts">
	// Fonts, self-hosted: Zilla Slab for words, Martian Mono for numbers and labels (font-display: swap).
	import '@fontsource/zilla-slab/400.css';
	import '@fontsource/zilla-slab/400-italic.css';
	import '@fontsource/zilla-slab/500.css';
	import '@fontsource/zilla-slab/600.css';
	import '@fontsource/zilla-slab/700.css';
	import '@fontsource/martian-mono/400.css';
	import '@fontsource/martian-mono/500.css';
	// The design system, in its order: tokens, then components, then the rules all pages share.
	import '#lib/styles/tokens.css';
	import '#lib/styles/components.css';
	import '#lib/styles/site.css';
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import Footer from '#lib/components/Footer.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import { common } from '#lib/copy/common.ts';
	import { langOf } from '#lib/i18n.ts';

	let { children }: { children: Snippet } = $props();

	const lang = $derived(langOf(page.url.pathname));

	// The server sets <html lang> on each page (hooks.server.ts); keep it right when the app moves
	// between the English and Spanish pages without a reload.
	$effect(() => {
		document.documentElement.lang = lang;
	});
</script>

<div class="page yz-root yz-grain">
	<a class="skip-link yz-button yz-button--secondary" href="#main">{common[lang].skip}</a>
	<Nav />
	<main id="main" style="flex-grow: 1;">
		{@render children()}
		<div class="spacer" aria-hidden="true"></div>
	</main>
	<Footer />
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	/* Off screen until it has focus; then it sits over the nav, above the grain. */
	.skip-link {
		position: absolute;
		top: var(--space-8);
		left: var(--space-16);
		z-index: 101;
		background: var(--surface);
	}
	.skip-link:not(:focus) {
		width: 1px;
		height: 1px;
		min-height: 0;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
		border: 0;
	}
</style>
