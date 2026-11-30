<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import { common } from '#lib/copy/common.ts';
	import { langOf } from '#lib/i18n.ts';
	import { THEME_KEY, storedThemeMode, type ThemeMode } from '#lib/theme.ts';

	const MODES: ThemeMode[] = ['system', 'light', 'dark'];
	const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

	const t = $derived(common[langOf(page.url.pathname)].theme);

	// The prerendered page always marks System, the default. In the browser, a stored choice is
	// marked before first paint by the script under the switch, and the app starts from it too.
	let mode: ThemeMode = $state(browser ? storedThemeMode() : 'system');
	const options: HTMLButtonElement[] = [];
	let prefersLight: MediaQueryList | undefined;

	// Matches each option by its data-mode, not its name, which is in the page's language.
	const PRESELECT =
		'<script>(() => {' +
		"let mode = 'system';" +
		`try { const stored = localStorage.getItem('${THEME_KEY}'); if (stored === 'light' || stored === 'dark') mode = stored; } catch {}` +
		'for (const option of document.currentScript.previousElementSibling.children) {' +
		'const on = option.dataset.mode === mode;' +
		"option.setAttribute('aria-checked', String(on)); option.tabIndex = on ? 0 : -1; }" +
		'})();</' +
		'script>';

	/** Puts the resolved theme on <html>, where tokens.css and the screenshots read it. */
	function apply() {
		const light = mode === 'light' || (mode === 'system' && Boolean(prefersLight?.matches));
		document.documentElement.dataset.theme = light ? 'light' : 'dark';
	}

	function pick(next: ThemeMode) {
		mode = next;
		try {
			localStorage.setItem(THEME_KEY, next);
		} catch {
			// Storage can be off; the choice then lasts until the page is closed.
		}
		apply();
	}

	/** Arrow keys move the choice, as in any radio group, and focus follows it. */
	function move(event: KeyboardEvent) {
		const step = STEPS[event.key];
		if (!step) return;
		event.preventDefault();
		const index = (MODES.indexOf(mode) + step + MODES.length) % MODES.length;
		pick(MODES[index]);
		options[index]?.focus();
	}

	onMount(() => {
		prefersLight = matchMedia('(prefers-color-scheme: light)');
		apply();

		// While on System, follow the system's setting as it changes.
		const follow = () => {
			if (mode === 'system') apply();
		};
		prefersLight.addEventListener('change', follow);
		return () => prefersLight?.removeEventListener('change', follow);
	});
</script>

<div class="yz-theme" role="radiogroup" aria-label={t.label}>
	<button
		bind:this={options[0]}
		class="yz-theme__option"
		type="button"
		role="radio"
		data-mode="system"
		aria-label={t.system}
		aria-checked={mode === 'system'}
		tabindex={mode === 'system' ? 0 : -1}
		onclick={() => pick('system')}
		onkeydown={move}
	>
		<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true">
			<rect x="3" y="4" width="14" height="10"></rect>
			<path d="M7 17h6M10 14v3"></path>
		</svg>
	</button>
	<button
		bind:this={options[1]}
		class="yz-theme__option"
		type="button"
		role="radio"
		data-mode="light"
		aria-label={t.light}
		aria-checked={mode === 'light'}
		tabindex={mode === 'light' ? 0 : -1}
		onclick={() => pick('light')}
		onkeydown={move}
	>
		<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true">
			<rect x="7" y="7" width="6" height="6"></rect>
			<path
				d="M10 2v2.5M10 15.5V18M2 10h2.5M15.5 10H18M4.3 4.3l1.8 1.8M13.9 13.9l1.8 1.8M4.3 15.7l1.8-1.8M13.9 6.1l1.8-1.8"
			></path>
		</svg>
	</button>
	<button
		bind:this={options[2]}
		class="yz-theme__option"
		type="button"
		role="radio"
		data-mode="dark"
		aria-label={t.dark}
		aria-checked={mode === 'dark'}
		tabindex={mode === 'dark' ? 0 : -1}
		onclick={() => pick('dark')}
		onkeydown={move}
	>
		<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true">
			<path d="M15.5 12.5A6.5 6.5 0 0 1 7.5 4.5a6.5 6.5 0 1 0 8 8z"></path>
		</svg>
	</button>
</div>
<!-- Runs as the page is parsed, so a stored Light or Dark is marked before first paint. -->
{@html PRESELECT}
