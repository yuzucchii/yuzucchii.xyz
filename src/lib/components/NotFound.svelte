<script lang="ts">
	import { page } from '$app/state';
	import { errors } from '#lib/copy/errors.ts';
	import { langOf, localize } from '#lib/i18n.ts';
	import Seo from './Seo.svelte';

	type Props = {
		/** The HTTP status. Anything but 404 gets the generic wording. */
		status?: number;
	};

	let { status = 404 }: Props = $props();

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(errors[lang]);
	const copy = $derived(status === 404 ? t.missing : t.failed);
</script>

<!-- Not one of the approved pages: the 404 (and any other error), built from the Portfolio and Blog intros. -->
<Seo title={copy.seoTitle} description={copy.description} />

<section class="wrap intro" aria-labelledby="page-title">
	<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{status}</p>
	<h1 class="display" id="page-title">{copy.title}</h1>
	<p class="lead">{copy.lead}</p>
	<div class="actions">
		<a class="yz-button yz-button--secondary" href={localize('/portfolio', lang)}
			>{t.seeWork}<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg
			></a
		>
		<a class="yz-button yz-button--ghost" href={localize('/', lang)}>{t.home}</a>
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
