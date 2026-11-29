<script lang="ts">
	import { page } from '$app/state';
	import Carousel from '$lib/components/Carousel.svelte';
	import ReachBand from '$lib/components/ReachBand.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { portfolio } from '$lib/copy/portfolio';
	import { langOf } from '$lib/i18n';
	import { LINKS } from '$lib/site';
	import { portfolioGraph } from '$lib/structured-data';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(portfolio[lang]);
</script>

<Seo
	title={t.seoTitle}
	description={t.description}
	path="/portfolio"
	jsonLd={portfolioGraph(lang, t.seoTitle, t.description)}
/>

<section class="wrap intro" aria-labelledby="page-title">
	<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{t.eyebrow}</p>
	<h1 class="display" id="page-title">{t.title}</h1>
	<p class="lead">{t.lead}</p>
</section>

<section class="wrap block" id="duvet" aria-labelledby="duvet-title">
	<div class="duvet">
		<div class="duvet-head">
			<p class="duvet-brand label">
				<img
					src="/images/duvet-icon-32.png"
					srcset="/images/duvet-icon-32.png 1x, /images/duvet-icon-64.png 2x, /images/duvet-icon-96.png 3x"
					alt=""
					width="28"
					height="28"
				/>{t.duvet.role}
			</p>
			<h2 class="display" id="duvet-title">Duvet</h2>
			<p class="lead">{t.duvet.lead}</p>
		</div>

		<Carousel />

		<dl class="yz-stats">
			{#each t.duvet.stats as stat (stat.label)}
				<div class="yz-stat">
					<dt class="yz-stat__label label">{stat.label}</dt>
					<dd class="yz-stat__value figure">{stat.value}</dd>
					<dd class="yz-stat__source">{stat.source}</dd>
				</div>
			{/each}
		</dl>

		<dl class="details">
			{#each t.duvet.details as [term, value] (term)}
				<div class="detail">
					<dt class="label">{term}</dt>
					<dd class="body">{value}</dd>
				</div>
			{/each}
		</dl>

		<div class="duvet-foot">
			<ul class="yz-tags">
				<li class="yz-tag">Flutter</li>
				<li class="yz-tag">Svelte 5</li>
				<li class="yz-tag">Electrobun</li>
				<li class="yz-tag">Go</li>
				<li class="yz-tag">WebRTC</li>
			</ul>
			<div class="duvet-actions">
				<a class="yz-button yz-button--duvet" href={LINKS.duvet}
					>{t.duvet.open}<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"
						><path d="M6 14 14 6M7 6h7v7"></path></svg
					></a
				>
				<a class="yz-button yz-button--ghost" href={LINKS.duvetDownload}
					>{t.duvet.download.text}<span class="yz-visually-hidden">{t.duvet.download.hidden}</span><svg
						class="yz-icon"
						viewBox="0 0 20 20"
						aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
					></a
				>
				<a class="yz-button yz-button--ghost" href={LINKS.duvetSource}
					>{t.duvet.source.text}<span class="yz-visually-hidden">{t.duvet.source.hidden}</span><svg
						class="yz-icon"
						viewBox="0 0 20 20"
						aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
					></a
				>
			</div>
		</div>
	</div>
</section>

<section class="wrap block" id="seyfert" aria-labelledby="project-seyfert">
	<article class="yz-project">
		<div class="yz-project__grid">
			<div class="yz-project__body">
				<div class="seyfert-body">
					<div class="yz-project__head">
						<p class="yz-project__eyebrow label">{t.seyfert.role}</p>
						<h2 class="yz-project__name headline" id="project-seyfert">Seyfert</h2>
						{#each t.seyfert.summary as paragraph (paragraph)}
							<p class="yz-project__summary body">{paragraph}</p>
						{/each}
					</div>
					<div class="seyfert-side">
						<dl class="yz-stats">
							{#each t.seyfert.stats as stat (stat.label)}
								<div class="yz-stat">
									<dt class="yz-stat__label label">{stat.label}</dt>
									<dd class="yz-stat__value figure">{stat.value}</dd>
									<dd class="yz-stat__source">{stat.source}</dd>
								</div>
							{/each}
						</dl>
						<div class="yz-project__actions">
							<a class="yz-button yz-button--secondary" href={LINKS.seyfert}
								><span class="yz-visually-hidden">{t.seyfert.github.hidden}</span>{t.seyfert.github.text}<svg
									class="yz-icon"
									viewBox="0 0 20 20"
									aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
								></a
							>
							<a class="yz-button yz-button--ghost" href={LINKS.sponsor}
								>{t.seyfert.sponsor}<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"
									><path d="M6 14 14 6M7 6h7v7"></path></svg
								></a
							>
						</div>
					</div>
				</div>
			</div>
		</div>
	</article>
</section>

<section class="wrap section" aria-labelledby="range-title">
	<div class="yz-section-head">
		<div class="yz-section-head__text">
			<p class="yz-section-head__eyebrow label">{t.range.eyebrow}</p>
			<h2 class="yz-section-head__title headline" id="range-title">{t.range.title}</h2>
		</div>
	</div>
	<ul class="yz-tags">
		<li class="yz-tag">TypeScript</li>
		<li class="yz-tag">Dart</li>
		<li class="yz-tag">Svelte</li>
		<li class="yz-tag">Gleam</li>
		<li class="yz-tag">Go</li>
		<li class="yz-tag">Zig</li>
		<li class="yz-tag">Haskell</li>
	</ul>
</section>

<ReachBand />

<style>
	.intro { display: grid; gap: var(--space-16); padding-top: var(--space-96); }
	.intro h1, .intro p { margin: 0; }
	.intro h1 { color: var(--ink); text-wrap: balance; }
	.intro p { max-width: var(--size-measure); color: var(--ink-muted); }
	.block { padding-top: var(--space-64); }
	.section { padding-top: var(--space-96); }
	.duvet { display: grid; gap: var(--space-48); padding: var(--space-48); border-radius: var(--radius-card); background: var(--surface); box-shadow: var(--shadow-duvet); }
	.duvet-head { display: grid; gap: var(--space-12); }
	.duvet-brand { display: inline-flex; align-items: center; gap: var(--space-8); margin: 0; color: var(--duvet-text); text-transform: uppercase; }
	.duvet-head h2, .duvet-head p { margin: 0; }
	.duvet-head h2 { color: var(--ink); }
	.duvet-head p { max-width: var(--size-measure); color: var(--ink-muted); }
	.details { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-32); margin: 0; }
	.detail { display: grid; align-content: start; gap: var(--space-8); }
	.detail dt { color: var(--duvet-text); text-transform: uppercase; }
	.detail dd { margin: 0; color: var(--ink-muted); }
	.duvet-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-24); }
	.duvet-actions { display: flex; flex-wrap: wrap; gap: var(--space-8); }
	.seyfert-body { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: var(--space-48); align-items: start; }
	.seyfert-side { display: grid; gap: var(--space-24); }
	@media (max-width: 900px) {
	  .details { grid-template-columns: repeat(2, minmax(0, 1fr)); }
	  .seyfert-body { grid-template-columns: minmax(0, 1fr); gap: var(--space-32); }
	}
	@media (max-width: 639px) {
	  .intro { padding-top: var(--space-64); }
	  .block { padding-top: var(--space-48); }
	  .section { padding-top: var(--space-64); }
	  .duvet { gap: var(--space-32); padding: var(--space-24); }
	  .details { grid-template-columns: minmax(0, 1fr); gap: var(--space-24); }
	}

	/* Not in the approved design: between about 740px and 1060px wide, "335,874" is wider than the
	   Stat component's 11rem column and runs into the stat beside it. A 14rem minimum keeps the stats
	   in one row at 1440px and drops to two columns in between. */
	@media (min-width: 640px) {
	  .duvet .yz-stats { grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); }
	}
</style>
