<script lang="ts">
	import { onMount } from 'svelte';
	import { TUITA } from '#lib/site.ts';

	type Props = {
		/**
		 * Which of tuita's embeds: `posts` (the profile card, then the newest public posts, pinned first),
		 * `card` (picture, name, handle, bio) or `full` (banner, bio, location, website, join date, counts).
		 */
		view: 'posts' | 'card' | 'full';
		/** The frame's name for screen readers. */
		title: string;
		/** The height before the frame reports its own (and without JavaScript). */
		height?: number;
	};

	let { view, title, height: initialHeight = 480 }: Props = $props();

	// 20 posts is the most the embed shows; pages link to the profile for the rest.
	const PATHS = { posts: '/posts?limit=20', card: '', full: '/full' } as const;
	const base = $derived(`${TUITA.origin}/embed/@${TUITA.handle}${PATHS[view]}`);
	const join = $derived(base.includes('?') ? '&' : '?');

	// The frame posts {type: 'tuita:embed-size', height} on load and whenever its card resizes. We size it
	// here instead of loading tuita's /embed.js, so the site runs no third-party script.
	let frame: HTMLIFrameElement | undefined = $state();
	let reported: number | undefined = $state();
	const height = $derived(reported ?? initialHeight);

	// The embed follows the reader's system unless told a theme, and the site may be set against the
	// system, so the frame gets <html data-theme> and is rendered only once that's known (no double load).
	let theme: string | undefined = $state();

	onMount(() => {
		const root = document.documentElement;
		const read = () => (theme = root.dataset.theme === 'light' ? 'light' : 'dark');
		read();
		const observer = new MutationObserver(read);
		observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

		const onMessage = (event: MessageEvent) => {
			if (event.origin !== TUITA.origin || event.source !== frame?.contentWindow) return;
			const data = event.data as { type?: unknown; height?: unknown } | null;
			if (data?.type !== 'tuita:embed-size') return;
			const next = Number(data.height);
			if (next > 0 && next < 100_000) reported = Math.ceil(next);
		};
		addEventListener('message', onMessage);

		return () => {
			observer.disconnect();
			removeEventListener('message', onMessage);
		};
	});
</script>

<div class="tuita">
	{#if theme}
		<iframe bind:this={frame} src="{base}{join}theme={theme}" {title} style="height: {height}px" loading="lazy"
		></iframe>
	{/if}
	<noscript>
		<iframe src={base} {title} style="height: {initialHeight}px" loading="lazy"></iframe>
	</noscript>
</div>

<style>
	.tuita {
		width: 100%;
		max-width: 550px;
	}
	iframe {
		display: block;
		width: 100%;
		border: 0;
		border-radius: 18px;
		color-scheme: normal;
	}
</style>
