<script lang="ts">
	import { page } from '$app/state';
	import ThemeSwitch from './ThemeSwitch.svelte';

	const LINKS = [
		{ href: '/', label: 'About' },
		{ href: '/portfolio', label: 'Portfolio' },
		{ href: '/blog', label: 'Blog' },
		{ href: '/contact', label: 'Contact' }
	];

	// Glass only once content scrolls under the nav: the sentinel marks the top of the page.
	let glass = $state(false);
	let sentinel: HTMLDivElement;

	$effect(() => {
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) glass = !entry.isIntersecting;
		});
		observer.observe(sentinel);
		return () => observer.disconnect();
	});
</script>

<div class="sentinel" bind:this={sentinel} aria-hidden="true"></div>
<header class={['yz-nav', glass && 'yz-nav--glass']}>
	<div class="yz-nav__inner">
		<a class="yz-nav__mark title" href="/">yuzucchii</a>
		<nav class="yz-nav__menu" aria-label="Main">
			<ul class="yz-nav__links">
				{#each LINKS as link (link.href)}
					<li>
						<a
							class="yz-nav__link"
							href={link.href}
							aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.label}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
		<ThemeSwitch />
	</div>
</header>

<style>
	/* Out of the flow at the very top of .page: it leaves the viewport as soon as the page scrolls. */
	.sentinel {
		position: absolute;
		top: 0;
		left: 0;
		width: 1px;
		height: 1px;
		pointer-events: none;
	}
</style>
