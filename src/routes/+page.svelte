<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { LINKS, SITE_NAME, absolute } from '$lib/site';

	const PERSON = absolute('/#person');
	const DUVET = `${LINKS.duvet}/#organization`;
</script>

<Seo
	title="yuzucchii: about me"
	description="I'm yuzucchii, a developer from Colombia. I've been writing software since 2018, and what I care about most is how it looks and feels."
	path="/"
	jsonLd={{
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': PERSON,
				name: SITE_NAME,
				url: absolute('/'),
				image: absolute('/images/avatar-192.jpg'),
				sameAs: [LINKS.github]
			},
			{
				'@type': 'Organization',
				'@id': DUVET,
				name: 'Duvet',
				url: LINKS.duvet,
				founder: { '@id': PERSON }
			}
		]
	}}
/>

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
		<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">About me</p>
		<h1 class="display" id="hero-title">I design every screen I ship.</h1>
		<p class="lead">
			I'm yuzucchii, a developer from Colombia. I've been writing software since 2018, and what I care about most
			is how it looks and feels: the type, the spacing, and the way it answers when you use it.
		</p>
	</div>
	<div class="actions">
		<a class="yz-button yz-button--secondary" href="/portfolio"
			>See my work<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg
			></a
		>
		<a class="yz-button yz-button--ghost" href="/contact">Talk to me on Duvet</a>
	</div>
</section>

<section class="wrap section" aria-labelledby="care-title">
	<div class="yz-section-head">
		<div class="yz-section-head__text">
			<p class="yz-section-head__eyebrow label">Principles</p>
			<h2 class="yz-section-head__title headline" id="care-title">What I care about</h2>
		</div>
	</div>
	<ul class="principles">
		<li class="principle">
			<h3 class="title">Taste is a feature.</h3>
			<p class="body">
				Software people open every day should look like someone cared. Most of my time goes into the details nobody
				asks for.
			</p>
		</li>
		<li class="principle">
			<h3 class="title">Results over effort.</h3>
			<p class="body">I'd rather show you a number than tell you how hard I worked.</p>
		</li>
		<li class="principle">
			<h3 class="title">Communities should own their home.</h3>
			<p class="body">
				The place people talk shouldn't decide what they're allowed to say. That's why I'm building Duvet.
			</p>
		</li>
	</ul>
</section>

<section class="wrap section split">
	<div>
		<div class="yz-section-head">
			<div class="yz-section-head__text">
				<p class="yz-section-head__eyebrow label">Story</p>
				<h2 class="yz-section-head__title headline">How I got here</h2>
			</div>
		</div>
		<ol class="yz-milestones">
			<li class="yz-milestone yz-milestone--now">
				<span class="yz-milestone__when data">Now</span>
				<p class="yz-milestone__what title">Running my own company</p>
				<p class="yz-milestone__detail">
					Founder and active developer of Duvet. The work is in the <a class="yz-link" href="/portfolio">portfolio</a>.
				</p>
			</li>
			<li class="yz-milestone">
				<span class="yz-milestone__when data">2022</span>
				<p class="yz-milestone__what title">Created my first framework</p>
				<p class="yz-milestone__detail">Seyfert, which I created and owned. Other developers still build on it.</p>
			</li>
			<li class="yz-milestone">
				<span class="yz-milestone__when data">2018</span>
				<p class="yz-milestone__what title">Wrote my first programs</p>
				<p class="yz-milestone__detail">Discord bots, in TypeScript, Haskell and CoffeeScript.</p>
			</li>
		</ol>
	</div>
	<div>
		<div class="yz-section-head">
			<div class="yz-section-head__text">
				<p class="yz-section-head__eyebrow label">Me</p>
				<h2 class="yz-section-head__title headline">The short version</h2>
			</div>
		</div>
		<dl class="facts">
			<dt class="label">Based in</dt>
			<dd class="body">Colombia, UTC−5</dd>
			<dt class="label">Doing</dt>
			<dd class="body">Founder and active developer, Duvet</dd>
			<dt class="label">Shipping since</dt>
			<dd class="body">2018</dd>
			<dt class="label">Works on</dt>
			<dd class="body">MacOS</dd>
			<dt class="label">Listens to</dt>
			<dd class="body">bôa, [and more you love]</dd>
			<dt class="label">Speaks</dt>
			<dd class="body">[your languages]</dd>
			<dt class="label">Off screen</dt>
			<dd class="body">[what you do away from the computer]</dd>
		</dl>
	</div>
</section>

<section class="wrap section" aria-labelledby="reach-title">
	<div class="band">
		<div class="band-text">
			<h2 class="title" id="reach-title">The fastest way to reach me is Duvet.</h2>
			<p class="small">Copy my code from your phone, or open it here.</p>
		</div>
		<a class="yz-button yz-button--secondary" href="/contact"
			>My Duvet card<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg
			></a
		>
	</div>
</section>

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
	.band { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-24); padding: var(--space-48); border-radius: var(--radius-card); background: var(--surface); box-shadow: var(--shadow-rim); }
	.band-text { display: grid; gap: var(--space-8); }
	.band h2, .band p { margin: 0; }
	.band p { color: var(--ink-muted); }
	@media (max-width: 900px) {
	  .principles { grid-template-columns: minmax(0, 1fr); gap: var(--space-24); }
	}
	@media (max-width: 639px) {
	  .hero { padding-top: var(--space-64); }
	  .section { padding-top: var(--space-64); }
	  .split { grid-template-columns: minmax(0, 1fr); gap: var(--space-48); }
	  .facts { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
	  .facts dd { margin-bottom: var(--space-12); }
	  .band { padding: var(--space-24); }
	}
</style>
