<script lang="ts">
	import { page } from '$app/state';
	import { BUILD_COMMIT, BUILD_DAY } from '#lib/build.ts';
	import { common } from '#lib/copy/common.ts';
	import { formatDay } from '#lib/dates.ts';
	import { langOf } from '#lib/i18n.ts';
	import { FEED, LINKS } from '#lib/site.ts';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(common[lang].footer);
	const year = BUILD_DAY.slice(0, 4);
</script>

<footer class="yz-footer">
	<div class="yz-footer__inner">
		<p class="yz-footer__about"><strong>yuzucchii</strong>. {t.madeIn} © {year}</p>
		<ul class="yz-links">
			<li><a class="yz-link yz-link--muted" href={FEED.path}>{t.rss}</a></li>
			<li><a class="yz-link yz-link--muted" href="/sitemap.xml">{t.sitemap}</a></li>
			<li><a class="yz-link yz-link--muted" href="/llms.txt">llms.txt</a></li>
			<li><a class="yz-link yz-link--muted" href={LINKS.sponsor}>{t.sponsor}</a></li>
			<li><a class="yz-link yz-link--muted" href={LINKS.github}>GitHub</a></li>
		</ul>
		<p class="yz-footer__build">{t.built(formatDay(BUILD_DAY, lang), BUILD_COMMIT)}</p>
	</div>
</footer>
