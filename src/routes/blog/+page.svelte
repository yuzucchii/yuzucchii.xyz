<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { formatDay } from '$lib/dates';
	import { posts } from '$lib/posts';
	import TuitaEmbed from '$lib/components/TuitaEmbed.svelte';
	import { LINKS } from '$lib/site';
</script>

<Seo
	title="yuzucchii: blog"
	description="Writing on software, design and how things are built. Strong opinions in plain words."
	path="/blog"
/>

<section class="wrap intro" aria-labelledby="page-title">
	<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">Blog</p>
	<h1 class="display" id="page-title">Writing</h1>
	<p class="lead">On software, design and how things are built. Strong opinions in plain words.</p>
</section>

<section class="wrap" aria-label="Posts">
	<div class="list">
		{#if posts.length}
			<ul class="yz-posts">
				{#each posts as post (post.slug)}
					<li>
						<a class="yz-post__link" href="/blog/{post.slug}">
							<span class="yz-post__date data">{formatDay(post.date)}</span>
							<span class="yz-post__title title">{post.title}</span>
							<span class="yz-post__summary">{post.summary}</span>
						</a>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="empty body">Nothing published yet. The first post is on its way.</p>
		{/if}
		<p class="follow small" style="margin: 0;">
			<a class="yz-link yz-link--muted" href="/rss.xml">Follow along with RSS</a>
		</p>
	</div>
</section>

<section class="wrap tuits" aria-labelledby="tuits-title">
	<h2 class="title" id="tuits-title">Short ones, on tuita</h2>
	<p class="body">The thoughts that don't need a post. My newest tuits, straight from tuita.</p>
	<TuitaEmbed view="posts" title="Posts by @yuzu on tuita" height={720} />
	<p class="small" style="margin: 0;">
		<a class="yz-link yz-link--muted" href={LINKS.tuita}>Every tuit on tuita</a>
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
