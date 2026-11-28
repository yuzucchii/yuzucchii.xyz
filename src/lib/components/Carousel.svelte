<script lang="ts">
	import { duvetScreens, screenSrcset, screenUrl } from '$lib/duvet-screens';

	// The slide's width on /portfolio: the page column minus the Duvet card's padding (see the page's CSS).
	const SIZES = '(max-width: 639px) calc(100vw - 80px), (max-width: 1183px) calc(100vw - 160px), 1024px';

	const total = duvetScreens.length;
	let index = $state(0);

	const pad = (value: number) => String(value).padStart(2, '0');

	function go(target: number) {
		index = (target + total) % total;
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
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section class="yz-carousel" aria-roledescription="carousel" aria-label="Duvet screens" {onkeydown}>
	<div class="yz-carousel__viewport">
		<div class="yz-carousel__track" style="transform: translateX(-{index * 100}%);">
			{#each duvetScreens as screen, i (screen.id)}
				<div
					class="yz-carousel__slide"
					role="group"
					aria-roledescription="slide"
					aria-label="{i + 1} of {total}"
					aria-hidden={i !== index}
				>
					<img
						class="yz-shot__img yz-shot__img--dark"
						src={screenUrl(screen.dark.src, 1920)}
						srcset={screenSrcset(screen.dark.src)}
						sizes={SIZES}
						alt={screen.dark.alt}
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
						alt={screen.light.alt}
						width="1920"
						height="1200"
						loading="lazy"
						decoding="async"
					/>
				</div>
			{/each}
		</div>
	</div>
	<div class="yz-carousel__foot">
		<p class="yz-carousel__caption">{duvetScreens[index].caption}</p>
		<div class="yz-carousel__controls">
			<button
				class="yz-button yz-button--secondary yz-button--icon"
				type="button"
				aria-label="Previous screen"
				onclick={() => go(index - 1)}
			>
				<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"></path></svg>
			</button>
			<p class="yz-carousel__count" aria-live="polite">{pad(index + 1)} / {pad(total)}</p>
			<div class="yz-carousel__bars">
				{#each duvetScreens as screen, i (screen.id)}
					<button
						class="yz-carousel__bar"
						type="button"
						aria-label="Show screen {i + 1}"
						aria-current={i === index}
						onclick={() => go(i)}
					></button>
				{/each}
			</div>
			<button
				class="yz-button yz-button--secondary yz-button--icon"
				type="button"
				aria-label="Next screen"
				onclick={() => go(index + 1)}
			>
				<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"></path></svg>
			</button>
		</div>
	</div>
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
