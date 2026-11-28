<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { formatDay } from '$lib/dates';
	import { posts } from '$lib/posts';
</script>

<Seo
	title="yuzucchii: blog"
	description="Writing on software, design and Duvet. Strong opinions in plain words."
	path="/blog"
/>

<section class="wrap intro" aria-labelledby="page-title">
	<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">Blog</p>
	<h1 class="display" id="page-title">Writing</h1>
	<p class="lead">On software, design and Duvet. Strong opinions in plain words.</p>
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

<style>
	.intro { display: grid; gap: var(--space-16); padding-top: var(--space-96); }
	.intro h1, .intro p { margin: 0; }
	.intro h1 { color: var(--ink); }
	.intro p { max-width: var(--size-measure); color: var(--ink-muted); }
	.list { max-width: 880px; padding-top: var(--space-64); }
	.empty { margin: 0; color: var(--ink-muted); }
	.follow { padding-top: var(--space-32); }
	@media (max-width: 639px) {
	  .intro { padding-top: var(--space-64); }
	  .list { padding-top: var(--space-48); }
	}
</style>
