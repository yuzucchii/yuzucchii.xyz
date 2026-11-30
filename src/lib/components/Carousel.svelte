<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { portfolio } from '#lib/copy/portfolio.ts';
	import { duvetScreens, screenSrcset, screenUrl } from '#lib/duvet-screens.ts';
	import { langOf } from '#lib/i18n.ts';

	// The slide's width on /portfolio: the page column minus the Duvet card's padding (see the page's CSS).
	const SIZES = '(max-width: 639px) calc(100vw - 80px), (max-width: 1183px) calc(100vw - 160px), 1024px';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(portfolio[lang].carousel);

	const total = duvetScreens.length;
	let index = $state(0);
	// What screen readers hear when the carousel moves. Empty at first, so nothing is read on load.
	let announcement = $state('');
	// Until the script runs (and without JavaScript), every slide is shown to screen readers and text-only
	// readers, each with its caption: the slides scroll sideways then. Once it runs, only the current one is.
	let mounted = $state(false);

	const pad = (value: number) => String(value).padStart(2, '0');

	function go(target: number) {
		index = (target + total) % total;
		announcement = t.announce(index + 1, total, duvetScreens[index].caption[lang]);
	}

	// The arrow keys move it while focus is inside. It never moves on its own.
	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			go(index - 1);
		}
		if (event.key === 'ArrowRight') {
			event.preventDefault();
			go(index + 1);
		}
	}

	onMount(() => {
		mounted = true;
	});
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section class="yz-carousel" aria-roledescription={t.roledescription} aria-label={t.label} {onkeydown}>
	<div class="yz-carousel__viewport">
		<div class="yz-carousel__track" style="transform: translateX(-{index * 100}%);">
			{#each duvetScreens as screen, i (screen.id)}
				<figure
					class="yz-carousel__slide"
					role="group"
					aria-roledescription={t.slide}
					aria-label={t.position(i + 1, total)}
					aria-hidden={mounted && i !== index ? 'true' : undefined}
				>
					<img
						class="yz-shot__img yz-shot__img--dark"
						src={screenUrl(screen.dark.src, 1920)}
						srcset={screenSrcset(screen.dark.src)}
						sizes={SIZES}
						alt={screen.dark.alt[lang]}
						width="1920"
						height="1200"
						loading="lazy"
						decoding="async"
					/>
					<img
						class="yz-shot__img yz-shot__img--light"
						src={screenUrl(screen.light.src, 1920)}
						srcset={screenSrcset(screen.light.src)}
						sizes={SIZES}
						alt={screen.light.alt[lang]}
						width="1920"
						height="1200"
						loading="lazy"
						decoding="async"
					/>
					<figcaption class="yz-visually-hidden">{screen.caption[lang]}</figcaption>
				</figure>
			{/each}
		</div>
	</div>
	<div class="yz-carousel__foot">
		<!-- The slide's own figcaption is what's read out; this line is the visible copy of it. -->
		<p class="yz-carousel__caption" aria-hidden="true">{duvetScreens[index].caption[lang]}</p>
		<div class="yz-carousel__controls">
			<button
				class="yz-button yz-button--secondary yz-button--icon"
				type="button"
				aria-label={t.previous}
				onclick={() => go(index - 1)}
			>
				<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"></path></svg>
			</button>
			<p class="yz-carousel__count" aria-hidden="true">{pad(index + 1)} / {pad(total)}</p>
			<div class="yz-carousel__bars">
				{#each duvetScreens as screen, i (screen.id)}
					<button
						class="yz-carousel__bar"
						type="button"
						aria-label={t.show(i + 1)}
						aria-current={i === index ? 'true' : undefined}
						onclick={() => go(i)}
					></button>
				{/each}
			</div>
			<button
				class="yz-button yz-button--secondary yz-button--icon"
				type="button"
				aria-label={t.next}
				onclick={() => go(index + 1)}
			>
				<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg>
			</button>
		</div>
	</div>
	<p class="yz-visually-hidden" aria-live="polite">{announcement}</p>
</section>

<style>
	/* Not in the approved design, which had three slides. With eight, the controls (two buttons,
	   the counter and eight bars: 440px) are wider than the Duvet card on a phone and pushed the
	   page sideways. Under 640px the bars give way; the buttons, the counter and the arrow keys
	   still move the carousel. */
	@media (max-width: 639px) {
		.yz-carousel__bars {
			display: none;
		}
	}
</style>
