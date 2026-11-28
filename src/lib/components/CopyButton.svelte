<script lang="ts">
	type Props = {
		/** The text that goes on the clipboard. */
		value: string;
		/** The button's name, for example "Copy Duvet ID". */
		label: string;
	};

	let { value, label }: Props = $props();

	// After a copy the button shows its check and says "Copied" for 1.6 s (Button README).
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText(value);
		} catch {
			return; // Clipboard blocked or unavailable: nothing was copied, so don't claim it was.
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1600);
	}

	$effect(() => () => clearTimeout(timer));
</script>

<button
	class="yz-button yz-button--ghost yz-button--icon"
	type="button"
	aria-label={copied ? 'Copied' : label}
	data-state={copied ? 'done' : 'idle'}
	onclick={copy}
>
	<svg class="yz-icon yz-icon-idle" viewBox="0 0 20 20" aria-hidden="true"
		><rect x="7" y="7" width="9" height="9"></rect><path d="M13 4H4v9"></path></svg
	>
	<svg class="yz-icon yz-icon-done" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"></path></svg>
</button>
