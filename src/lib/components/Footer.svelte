<script lang="ts">
	import { BUILD_COMMIT, BUILD_DAY } from '$lib/build';
	import { formatDay } from '$lib/dates';

	const built = formatDay(BUILD_DAY);
	const year = BUILD_DAY.slice(0, 4);
</script>

<footer class="yz-footer">
	<div class="yz-footer__inner">
		<p class="yz-footer__about"><strong>yuzucchii</strong>. Made in Colombia. © {year}</p>
		<ul class="yz-links">
			<li><a class="yz-link yz-link--muted" href="/rss.xml">RSS</a></li>
			<li><a class="yz-link yz-link--muted" href="/sitemap.xml">Sitemap</a></li>
			<li><a class="yz-link yz-link--muted" href="https://github.com/sponsors/yuzudev">Sponsor on GitHub</a></li>
			<li><a class="yz-link yz-link--muted" href="https://github.com/yuzudev">GitHub</a></li>
		</ul>
		<p class="yz-footer__build">Built {built} · {BUILD_COMMIT} · No cookies, no trackers</p>
	</div>
</footer>
