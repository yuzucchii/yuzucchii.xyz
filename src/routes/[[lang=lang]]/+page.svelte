<script lang="ts">
	import { page } from '$app/state';
	import ReachBand from '#lib/components/ReachBand.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { about } from '#lib/copy/about.ts';
	import { langOf, localize } from '#lib/i18n.ts';
	import { aboutGraph } from '#lib/structured-data.ts';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(about[lang]);
</script>

<Seo title={t.seoTitle} description={t.description} path="/" jsonLd={aboutGraph(lang, t.seoTitle, t.description)} />

<section class="wrap hero" aria-labelledby="hero-title">
	<span class="yz-avatar yz-avatar--glow"
		><img
			class="yz-avatar__img"
			src="/images/avatar-96.jpg"
			srcset="/images/avatar-96.jpg 1x, /images/avatar-192.jpg 2x"
			alt="yuzucchii"
			width="96"
			height="96"
		/></span
	>
	<div class="hero-text">
		<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{t.eyebrow}</p>
		<h1 class="display" id="hero-title">{t.title}</h1>
		<p class="lead">{t.lead}</p>
	</div>
	<div class="actions">
		<a class="yz-button yz-button--secondary" href={localize('/portfolio', lang)}
			>{t.seeWork}<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg
			></a
		>
		<a class="yz-button yz-button--ghost" href={localize('/contact', lang)}>{t.talk}</a>
	</div>
</section>

<section class="wrap section" aria-labelledby="care-title">
	<div class="yz-section-head">
		<div class="yz-section-head__text">
			<p class="yz-section-head__eyebrow label">{t.principles.eyebrow}</p>
			<h2 class="yz-section-head__title headline" id="care-title">{t.principles.title}</h2>
		</div>
	</div>
	<ul class="principles">
		{#each t.principles.items as principle (principle.title)}
			<li class="principle">
				<h3 class="title">{principle.title}</h3>
				<p class="body">{principle.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section class="wrap section split">
	<div>
		<div class="yz-section-head">
			<div class="yz-section-head__text">
				<p class="yz-section-head__eyebrow label">{t.story.eyebrow}</p>
				<h2 class="yz-section-head__title headline">{t.story.title}</h2>
			</div>
		</div>
		<ol class="yz-milestones">
			<li class="yz-milestone yz-milestone--now">
				<span class="yz-milestone__when data">{t.story.now.when}</span>
				<p class="yz-milestone__what title">{t.story.now.what}</p>
				<p class="yz-milestone__detail">
					{t.story.now.before}<a class="yz-link" href={localize('/portfolio', lang)}>{t.story.now.link}</a
					>{t.story.now.after}
				</p>
			</li>
			<li class="yz-milestone">
				<span class="yz-milestone__when data">2022</span>
				<p class="yz-milestone__what title">{t.story.seyfert.what}</p>
				<p class="yz-milestone__detail">{t.story.seyfert.detail}</p>
			</li>
			<li class="yz-milestone">
				<span class="yz-milestone__when data">2018</span>
				<p class="yz-milestone__what title">{t.story.first.what}</p>
				<p class="yz-milestone__detail">{t.story.first.detail}</p>
			</li>
		</ol>
	</div>
	<div>
		<div class="yz-section-head">
			<div class="yz-section-head__text">
				<p class="yz-section-head__eyebrow label">{t.me.eyebrow}</p>
				<h2 class="yz-section-head__title headline">{t.me.title}</h2>
			</div>
		</div>
		<dl class="facts">
			{#each t.me.facts as [term, value] (term)}
				<dt class="label">{term}</dt>
				<dd class="body">{value}</dd>
			{/each}
		</dl>
	</div>
</section>

<ReachBand />

<style>
	.hero { display: grid; justify-items: start; gap: var(--space-32); padding-top: var(--space-96); }
	.hero-text { display: grid; gap: var(--space-16); }
	.hero h1 { margin: 0; color: var(--ink); text-wrap: balance; }
	.hero p { margin: 0; max-width: var(--size-measure); color: var(--ink-muted); }
	.actions { display: flex; flex-wrap: wrap; gap: var(--space-12); }
	.section { padding-top: var(--space-96); }
	.principles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-32); margin: 0; padding: 0; list-style: none; }
	.principle { display: grid; align-content: start; gap: var(--space-8); }
	.principle h3, .principle p { margin: 0; }
	.principle h3 { color: var(--ink); }
	.principle p { color: var(--ink-muted); }
	.split { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-64); }
	.facts { display: grid; grid-template-columns: 9rem minmax(0, 1fr); gap: var(--space-16) var(--space-24); margin: 0; }
	.facts dt { padding-top: 0.45em; color: var(--ink-muted); text-transform: uppercase; }
	.facts dd { margin: 0; color: var(--ink); }
	@media (max-width: 900px) {
	  .principles { grid-template-columns: minmax(0, 1fr); gap: var(--space-24); }
	}
	@media (max-width: 639px) {
	  .hero { padding-top: var(--space-64); }
	  .section { padding-top: var(--space-64); }
	  .split { grid-template-columns: minmax(0, 1fr); gap: var(--space-48); }
	  .facts { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
	  .facts dd { margin-bottom: var(--space-12); }
	}
</style>
