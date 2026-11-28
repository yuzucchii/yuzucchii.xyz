<script lang="ts">
	import DuvetCard from '$lib/components/DuvetCard.svelte';
	import Seo from '$lib/components/Seo.svelte';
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
			It's the platform I built, so it's where I answer first. Scan the code with your phone's camera, or open it on
			this device.
		</p>
		<div class="elsewhere">
			<p class="label" style="margin: 0; color: var(--ink-muted); text-transform: uppercase;">Elsewhere</p>
			<ul class="yz-links">
				<li><a class="yz-link yz-link--muted" href="https://github.com/yuzudev">GitHub</a></li>
				<li><a class="yz-link yz-link--muted" href="mailto:me@yuzucchii.xyz">me@yuzucchii.xyz</a></li>
				<li><a class="yz-link yz-link--muted" href="https://github.com/sponsors/yuzudev">Sponsor on GitHub</a></li>
				<li><a class="yz-link yz-link--muted" href="#other">[Another network]</a></li>
			</ul>
		</div>
	</div>

	<DuvetCard />
</section>

<style>
	.contact { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--space-64); padding-top: var(--space-96); }
	.contact-text { display: grid; gap: var(--space-16); }
	.contact-text h1, .contact-text p { margin: 0; }
	.contact-text h1 { color: var(--ink); text-wrap: balance; }
	.contact-text p { max-width: 560px; color: var(--ink-muted); }
	.elsewhere { display: grid; gap: var(--space-8); padding-top: var(--space-32); }
	@media (max-width: 799px) {
	  .contact { grid-template-columns: minmax(0, 1fr); justify-items: center; }
	  .contact-text { justify-items: start; width: 100%; }
	}
	@media (max-width: 639px) {
	  .contact { padding-top: var(--space-64); gap: var(--space-48); }
	}
</style>
