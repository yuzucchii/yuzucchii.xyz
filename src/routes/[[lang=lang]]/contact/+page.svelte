<script lang="ts">
	import { page } from '$app/state';
	import DuvetCard from '#lib/components/DuvetCard.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import TuitaEmbed from '#lib/components/TuitaEmbed.svelte';
	import { contact } from '#lib/copy/contact.ts';
	import { langOf } from '#lib/i18n.ts';
	import { LINKS } from '#lib/site.ts';
	import { contactGraph } from '#lib/structured-data.ts';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(contact[lang]);
</script>

<Seo title={t.seoTitle} description={t.description} path="/contact" jsonLd={contactGraph(lang, t.seoTitle, t.description)} />

<section class="wrap contact" aria-labelledby="page-title">
	<div class="contact-text">
		<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{t.eyebrow}</p>
		<h1 class="display" id="page-title">{t.title}</h1>
		<p class="lead">{t.lead}</p>
		<div class="elsewhere">
			<h2 class="label" style="margin: 0; color: var(--ink-muted); text-transform: uppercase;">{t.elsewhere}</h2>
			<ul class="yz-links">
				<li><a class="yz-link yz-link--muted" href={LINKS.github}>GitHub</a></li>
				<li><a class="yz-link yz-link--muted" href="mailto:{LINKS.email}">{LINKS.email}</a></li>
				<li><a class="yz-link yz-link--muted" href={LINKS.sponsor}>{t.sponsor}</a></li>
				<li><a class="yz-link yz-link--muted" href={LINKS.tuita}>tuita</a></li>
				<li><a class="yz-link yz-link--muted" href={LINKS.x}>X (Twitter)</a></li>
				<li><a class="yz-link yz-link--muted" href={LINKS.bluesky}>Bluesky</a></li>
			</ul>
		</div>
		<TuitaEmbed view="full" title={t.tuitaFrame} height={340} />
	</div>

	<DuvetCard />
</section>

<style>
	.contact { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--space-64); padding-top: var(--space-96); }
	.contact-text { display: grid; gap: var(--space-16); }
	.contact-text h1, .contact-text p { margin: 0; }
	.contact-text h1 { color: var(--ink); text-wrap: balance; }
	.contact-text p { max-width: 560px; color: var(--ink-muted); }
	.elsewhere { display: grid; gap: var(--space-8); padding-top: var(--space-32); padding-bottom: var(--space-16); }
	@media (max-width: 799px) {
	  .contact { grid-template-columns: minmax(0, 1fr); justify-items: center; }
	  .contact-text { justify-items: start; width: 100%; }
	}
	@media (max-width: 639px) {
	  .contact { padding-top: var(--space-64); gap: var(--space-48); }
	}
</style>
