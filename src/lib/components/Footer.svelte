<script lang="ts">
	import { page } from '$app/state';
	import { BUILD_COMMIT, BUILD_DAY } from '$lib/build';
	import { common } from '$lib/copy/common';
	import { formatDay } from '$lib/dates';
	import { langOf, localize } from '$lib/i18n';
	import { LINKS } from '$lib/site';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(common[lang].footer);
	const year = BUILD_DAY.slice(0, 4);
</script>

<footer class="yz-footer">
	<div class="yz-footer__inner">
		<p class="yz-footer__about"><strong>yuzucchii</strong>. {t.madeIn} © {year}</p>
		<ul class="yz-links">
			<li><a class="yz-link yz-link--muted" href={localize('/rss.xml', lang)}>{t.rss}</a></li>
			<li><a class="yz-link yz-link--muted" href="/sitemap.xml">{t.sitemap}</a></li>
			<li><a class="yz-link yz-link--muted" href="/llms.txt">llms.txt</a></li>
			<li><a class="yz-link yz-link--muted" href={LINKS.sponsor}>{t.sponsor}</a></li>
			<li><a class="yz-link yz-link--muted" href={LINKS.github}>GitHub</a></li>
		</ul>
		<p class="yz-footer__build">{t.built(formatDay(BUILD_DAY, lang), BUILD_COMMIT)}</p>
	</div>
</footer>
