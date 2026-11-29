<script lang="ts">
	import DuvetCard from '$lib/components/DuvetCard.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import TuitaEmbed from '$lib/components/TuitaEmbed.svelte';
	import { LINKS } from '$lib/site';
</script>

<Seo
	title="yuzucchii: contact"
	description="Talk to me on Duvet. It's the platform I built, so it's where I answer first."
	path="/contact"
/>

<section class="wrap contact" aria-labelledby="page-title">
	<div class="contact-text">
		<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">Contact</p>
		<h1 class="display" id="page-title">Talk to me on Duvet.</h1>
		<p class="lead">
			It's the platform I built, so it's where I answer first. Scan my code with Duvet on your phone, or add my ID.
		</p>
		<div class="elsewhere">
			<p class="label" style="margin: 0; color: var(--ink-muted); text-transform: uppercase;">Elsewhere</p>
			<ul class="yz-links">
				<li><a class="yz-link yz-link--muted" href="https://github.com/yuzudev">GitHub</a></li>
				<li><a class="yz-link yz-link--muted" href="mailto:me@yuzucchii.xyz">me@yuzucchii.xyz</a></li>
				<li><a class="yz-link yz-link--muted" href="https://github.com/sponsors/yuzudev">Sponsor on GitHub</a></li>
				<li><a class="yz-link yz-link--muted" href={LINKS.tuita}>tuita</a></li>
				<li><a class="yz-link yz-link--muted" href="https://x.com/_yuzucchii">X (Twitter)</a></li>
			</ul>
		</div>
		<TuitaEmbed view="full" title="@yuzu's profile on tuita" height={340} />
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
