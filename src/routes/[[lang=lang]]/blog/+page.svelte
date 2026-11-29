<script lang="ts">
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import TuitaEmbed from '$lib/components/TuitaEmbed.svelte';
	import { blog } from '$lib/copy/blog';
	import { formatDay } from '$lib/dates';
	import { langOf, localize } from '$lib/i18n';
	import { posts } from '$lib/posts';
	import { LINKS } from '$lib/site';
	import { blogGraph } from '$lib/structured-data';

	const lang = $derived(langOf(page.url.pathname));
	const t = $derived(blog[lang]);
</script>

<Seo title={t.seoTitle} description={t.description} path="/blog" jsonLd={blogGraph(lang, t.seoTitle, t.description, posts)} />

<section class="wrap intro" aria-labelledby="page-title">
	<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{t.eyebrow}</p>
	<h1 class="display" id="page-title">{t.title}</h1>
	<p class="lead">{t.lead}</p>
</section>

<section class="wrap" aria-label={t.postsLabel}>
	<div class="list">
		{#if posts.length}
			<ul class="yz-posts">
				{#each posts as post (post.slug)}
					<li>
						<a class="yz-post__link" href={localize(`/blog/${post.slug}`, lang)}>
							<span class="yz-post__date data">{formatDay(post.date, lang)}</span>
							<span class="yz-post__title title">{post.title[lang]}</span>
							<span class="yz-post__summary">{post.summary[lang]}</span>
						</a>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="empty body">{t.empty}</p>
		{/if}
		<p class="follow small" style="margin: 0;">
			<a class="yz-link yz-link--muted" href={localize('/rss.xml', lang)}>{t.follow}</a>
		</p>
	</div>
</section>

<section class="wrap tuits" aria-labelledby="tuits-title">
	<h2 class="title" id="tuits-title">{t.tuita.title}</h2>
	<p class="body">{t.tuita.body}</p>
	<TuitaEmbed view="posts" title={t.tuita.frame} height={720} />
	<p class="small" style="margin: 0;">
		<a class="yz-link yz-link--muted" href={LINKS.tuita}>{t.tuita.all}</a>
	</p>
</section>

<style>
	.intro { display: grid; gap: var(--space-16); padding-top: var(--space-96); }
	.intro h1, .intro p { margin: 0; }
	.intro h1 { color: var(--ink); }
	.intro p { max-width: var(--size-measure); color: var(--ink-muted); }
	.list { max-width: 880px; padding-top: var(--space-64); }
	.empty { margin: 0; color: var(--ink-muted); }
	.follow { padding-top: var(--space-32); }
	.tuits { display: grid; gap: var(--space-16); padding-top: var(--space-96); }
	.tuits h2, .tuits > p { margin: 0; }
	.tuits h2 { color: var(--ink); }
	.tuits .body { max-width: var(--size-measure); color: var(--ink-muted); }
	@media (max-width: 639px) {
	  .intro { padding-top: var(--space-64); }
	  .list { padding-top: var(--space-48); }
	}
</style>
