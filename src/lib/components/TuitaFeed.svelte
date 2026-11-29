<script lang="ts">
	import { onMount } from 'svelte';
	import { TUITA } from '$lib/site';

	// tuita's "profile with posts" embed: the profile card, then the newest public posts, pinned first.
	// 20 is the most the embed shows; the link under it leads to the rest.
	const LIMIT = 20;
	const base = `${TUITA.origin}/embed/@${TUITA.handle}/posts?limit=${LIMIT}`;

	// The frame posts {type: 'tuita:embed-size', height} on load and whenever its card resizes. We size it
	// here instead of loading tuita's /embed.js, so the site runs no third-party script.
	let frame: HTMLIFrameElement | undefined = $state();
	let height = $state(720);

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
			if (next > 0 && next < 100_000) height = Math.ceil(next);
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
		<iframe
			bind:this={frame}
			src="{base}&theme={theme}"
			title="Posts by @{TUITA.handle} on tuita"
			style="height: {height}px"
			loading="lazy"
		></iframe>
	{/if}
	<noscript>
		<iframe src={base} title="Posts by @{TUITA.handle} on tuita" style="height: 720px" loading="lazy"
		></iframe>
	</noscript>
</div>

<style>
	.tuita {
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
