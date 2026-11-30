<script lang="ts">
	import { page } from '$app/state';
	import { contact } from '#lib/copy/contact.ts';
	import { DUVET_CODE_DOTS } from '#lib/duvet-code.ts';
	import { langOf } from '#lib/i18n.ts';
	import { DUVET_ID, LINKS } from '#lib/site.ts';
	import CopyButton from './CopyButton.svelte';

	const t = $derived(contact[langOf(page.url.pathname)].card);
</script>

<!--
	The Duvet code tile: the QR Duvet's apps show for a person, which holds their user ID and
	nothing else, and which a friend scans with Duvet on their phone (Friends, then the scan button).
	Its dots are drawn from DUVET_ID by `bun run duvet-code`, level H; the eyes are the same in every
	code of its size, so they're written here, and the avatar sits in the nine modules by nine
	cleared at its centre. Dots and eyes as the DuvetQR README describes.
-->
<section class="yz-duvet-card" aria-labelledby="duvet-handle">
	<p class="yz-duvet-card__brand label">
		<img
			class="yz-duvet-card__icon"
			src="/images/duvet-icon-32.png"
			srcset="/images/duvet-icon-32.png 1x, /images/duvet-icon-64.png 2x, /images/duvet-icon-96.png 3x"
			alt=""
			width="24"
			height="24"
		/>Duvet
	</p>
	<div class="yz-qr" role="img" aria-label={t.code}>
		<svg class="yz-qr__code" viewBox="0 0 200 200" aria-hidden="true">
			<path class="yz-qr__dot" d={DUVET_CODE_DOTS}></path>
			<rect class="yz-qr__eye" x="0" y="0" width="42.42" height="42.42"></rect><rect class="yz-qr__eye-hole" x="6.06" y="6.06" width="30.3" height="30.3"></rect><rect class="yz-qr__eye-pupil" x="12.12" y="12.12" width="18.18" height="18.18"></rect>
			<rect class="yz-qr__eye" x="157.58" y="0" width="42.42" height="42.42"></rect><rect class="yz-qr__eye-hole" x="163.64" y="6.06" width="30.3" height="30.3"></rect><rect class="yz-qr__eye-pupil" x="169.7" y="12.12" width="18.18" height="18.18"></rect>
			<rect class="yz-qr__eye" x="0" y="157.58" width="42.42" height="42.42"></rect><rect class="yz-qr__eye-hole" x="6.06" y="163.64" width="30.3" height="30.3"></rect><rect class="yz-qr__eye-pupil" x="12.12" y="169.7" width="18.18" height="18.18"></rect>
		</svg>
		<img
			class="yz-qr__avatar"
			src="/images/avatar-96.jpg"
			srcset="/images/avatar-96.jpg 2x, /images/avatar-192.jpg 4x"
			alt=""
			width="44"
			height="44"
		/>
	</div>
	<div class="yz-duvet-card__who">
		<p class="yz-duvet-card__handle title" id="duvet-handle">yuzucchii</p>
		<p class="yz-duvet-card__id">
			<span>{DUVET_ID}</span>
			<CopyButton value={DUVET_ID} label={t.copy} done={t.copied} />
		</p>
	</div>
	<a class="yz-button yz-button--duvet" href={LINKS.duvetDownload}
		>{t.get}<svg class="yz-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"></path></svg
		></a
	>
	<p class="yz-duvet-card__hint">{t.hint}</p>
</section>
