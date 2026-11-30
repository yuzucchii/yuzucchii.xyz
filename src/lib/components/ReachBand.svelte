<script lang="ts">
	import { page } from '$app/state';
	import { common } from '#lib/copy/common.ts';
	import { langOf, localize } from '#lib/i18n.ts';
	import { LINKS } from '#lib/site.ts';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(common[lang].reach);
</script>

<!--
	The band that closes About (from its approved design) and, since the Spanish version, Portfolio too,
	so the page that shows the work also says how to reach me. The email line is new in both.
-->
<section class="wrap section" aria-labelledby="reach-title">
	<div class="band">
		<div class="band-text">
			<h2 class="title" id="reach-title">{t.title}</h2>
			<p class="small">{t.body}</p>
			<p class="small">{t.email} <a class="yz-link" href="mailto:{LINKS.email}">{LINKS.email}</a>.</p>
		</div>
		<a class="yz-button yz-button--secondary" href={localize('/contact', lang)}
			>{t.button}<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg
			></a
		>
	</div>
</section>

<style>
	.section { padding-top: var(--space-96); }
	.band { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-24); padding: var(--space-48); border-radius: var(--radius-card); background: var(--surface); box-shadow: var(--shadow-rim); }
	.band-text { display: grid; gap: var(--space-8); }
	.band h2, .band p { margin: 0; }
	.band p { color: var(--ink-muted); }
	@media (max-width: 639px) {
	  .section { padding-top: var(--space-64); }
	  .band { padding: var(--space-24); }
	}
</style>
