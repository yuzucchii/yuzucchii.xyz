<script lang="ts">
	import Seo from './Seo.svelte';

	type Props = {
		/** The HTTP status. Anything but 404 gets the generic wording. */
		status?: number;
	};

	let { status = 404 }: Props = $props();

	const missing = $derived(status === 404);
</script>

<!-- Not one of the approved pages: the 404 (and any other error), built from the Portfolio and Blog intros. -->
<Seo
	title={missing ? 'yuzucchii: page not found' : 'yuzucchii: error'}
	description={missing ? "There's no page at this address." : 'This page failed to load.'}
/>

<section class="wrap intro" aria-labelledby="page-title">
	<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{status}</p>
	{#if missing}
		<h1 class="display" id="page-title">There's no page here.</h1>
		<p class="lead">The address may be mistyped, or the page has moved. Everything I've made is in the portfolio.</p>
	{:else}
		<h1 class="display" id="page-title">This page didn't load.</h1>
		<p class="lead">Reload it, or start again from the home page.</p>
	{/if}
	<div class="actions">
		<a class="yz-button yz-button--secondary" href="/portfolio"
			>See my work<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg
			></a
		>
		<a class="yz-button yz-button--ghost" href="/">About me</a>
	</div>
</section>

<style>
	.intro {
		display: grid;
		justify-items: start;
		gap: var(--space-16);
		padding-top: var(--space-96);
	}
	.intro h1,
	.intro p {
		margin: 0;
	}
	.intro h1 {
		color: var(--ink);
		text-wrap: balance;
	}
	.intro p {
		max-width: var(--size-measure);
		color: var(--ink-muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-12);
		padding-top: var(--space-16);
	}
	@media (max-width: 639px) {
		.intro {
			padding-top: var(--space-64);
		}
	}
</style>
