<script lang="ts">
	import Carousel from '$lib/components/Carousel.svelte';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="yuzucchii: portfolio"
	description="Mostly Duvet, the chat platform I founded and still build every day. Every screen of it is my design. Before it came Seyfert, the Discord framework I created."
	path="/portfolio"
/>

<section class="wrap intro" aria-labelledby="page-title">
	<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">Portfolio</p>
	<h1 class="display" id="page-title">Things I designed and built.</h1>
	<p class="lead">
		Mostly Duvet, the chat platform I founded and still build every day. Every screen of it is my design. Before it
		came Seyfert, the Discord framework I created.
	</p>
</section>

<section class="wrap block" aria-labelledby="duvet-title">
	<div class="duvet">
		<div class="duvet-head">
			<p class="duvet-brand label">
				<img
					src="/images/duvet-icon-32.png"
					srcset="/images/duvet-icon-32.png 1x, /images/duvet-icon-64.png 2x, /images/duvet-icon-96.png 3x"
					alt=""
					width="28"
					height="28"
				/>Founder and active developer
			</p>
			<h2 class="display" id="duvet-title">Duvet</h2>
			<p class="lead">
				A chat platform for communities: spaces with text and voice rooms, direct messages and groups, on desktop,
				phones and the web. I designed every screen of it, and I write its code.
			</p>
		</div>

		<Carousel />

		<dl class="yz-stats">
			<div class="yz-stat">
				<dt class="yz-stat__label label">Raised before launch</dt>
				<dd class="yz-stat__value figure">€2,000</dd>
				<dd class="yz-stat__source">From investors</dd>
			</div>
			<div class="yz-stat">
				<dt class="yz-stat__label label">Screens I designed</dt>
				<dd class="yz-stat__value figure">100%</dd>
				<dd class="yz-stat__source">Desktop and mobile</dd>
			</div>
			<div class="yz-stat">
				<dt class="yz-stat__label label">Lines of code</dt>
				<dd class="yz-stat__value figure">335,874</dd>
				<dd class="yz-stat__source">Six repositories, 28 Nov 2026</dd>
			</div>
		</dl>

		<dl class="details">
			<div class="detail">
				<dt class="label">What it is</dt>
				<dd class="body">
					Spaces with text and voice rooms, direct messages, groups and calls, with the same app on desktop, phones and
					the web.
				</dd>
			</div>
			<div class="detail">
				<dt class="label">Why it exists</dt>
				<dd class="body">
					Communities should own their home. Duvet is built so the place people talk doesn't decide what they're
					allowed to say.
				</dd>
			</div>
			<div class="detail">
				<dt class="label">The design</dt>
				<dd class="body">
					Every screen is mine: one calm, tactile language on every device, with real macOS glass and light and dark
					themes that feel the same everywhere.
				</dd>
			</div>
			<div class="detail">
				<dt class="label">The name</dt>
				<dd class="body">I named it after "Duvet" by bôa.</dd>
			</div>
			<div class="detail">
				<dt class="label">Who uses it</dt>
				<dd class="body">Friend groups and small communities who wanted a calmer place to talk.</dd>
			</div>
			<div class="detail">
				<dt class="label">How it's funded</dt>
				<dd class="body">By investors, from day one: €2,000 raised before launch.</dd>
			</div>
			<div class="detail">
				<dt class="label">Under the hood</dt>
				<dd class="body">
					A Go API and gateway with its own voice server, a Flutter app for phones and an Electrobun app for the
					desktop, kept feature for feature.
				</dd>
			</div>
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
				<a class="yz-button yz-button--duvet" href="https://duvet.chat"
					>Open Duvet<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
					></a
				>
				<a class="yz-button yz-button--ghost" href="https://duvet.chat/download"
					>Download<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
					></a
				>
				<a class="yz-button yz-button--ghost" href="https://github.com/duvetchat"
					>Source<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
					></a
				>
			</div>
		</div>
	</div>
</section>

<section class="wrap block" aria-labelledby="project-seyfert">
	<article class="yz-project">
		<div class="yz-project__grid">
			<div class="yz-project__body">
				<div class="seyfert-body">
					<div class="yz-project__head">
						<p class="yz-project__eyebrow label">Creator and former owner</p>
						<h2 class="yz-project__name headline" id="project-seyfert">Seyfert</h2>
						<p class="yz-project__summary body">
							A TypeScript framework for Discord bots. I created it in June 2022 and designed its architecture: easy by
							default, scalable by design.
						</p>
						<p class="yz-project__summary body">
							Developers build Discord bots on it, from weekend projects to bots in thousands of servers. It earns through
							donations and through my private consulting for bot developers.
						</p>
					</div>
					<div class="seyfert-side">
						<dl class="yz-stats">
							<div class="yz-stat">
								<dt class="yz-stat__label label">Stars on GitHub</dt>
								<dd class="yz-stat__value figure">333</dd>
								<dd class="yz-stat__source">28 Nov 2026</dd>
							</div>
							<div class="yz-stat">
								<dt class="yz-stat__label label">Installs last week</dt>
								<dd class="yz-stat__value figure">3,216</dd>
								<dd class="yz-stat__source">npm, 21–27 Nov 2026</dd>
							</div>
						</dl>
						<div class="yz-project__actions">
							<a class="yz-button yz-button--secondary" href="https://github.com/tiramisulabs/seyfert"
								>GitHub<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
								></a
							>
							<a class="yz-button yz-button--ghost" href="https://github.com/sponsors/yuzudev"
								>Sponsor on GitHub<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"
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
			<p class="yz-section-head__eyebrow label">Range</p>
			<h2 class="yz-section-head__title headline" id="range-title">Languages I've shipped in</h2>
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
