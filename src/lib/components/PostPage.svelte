<script lang="ts">
	import type { Snippet } from 'svelte';
	import { blog } from '#lib/copy/blog.ts';
	import { formatDay } from '#lib/dates.ts';
	import type { Post } from '#lib/posts.ts';
	import { postGraph } from '#lib/structured-data.ts';
	import { SITE_NAME } from '#lib/site.ts';
	import Seo from './Seo.svelte';

	type Props = {
		post: Post;
		/** The post's text, in plain HTML: Prose styles paragraphs, h2/h3, lists, quotes, code and images. */
		children: Snippet;
	};

	let { post, children }: Props = $props();
</script>

<!--
	Not one of the approved pages: the page for a real post, built from the Blog intro and the
	Prose component ("the post's own title is display, outside the prose block"). Posts aren't translated: the page
	is in the post's language, at its one address, with no twin.
-->
<Seo
	title="{SITE_NAME}: {post.title}"
	description={post.summary}
	path="/blog/{post.slug}"
	twins={false}
	type="article"
	published={post.date}
	jsonLd={postGraph(post)}
/>

<article class="wrap post" aria-labelledby="post-title">
	<header class="intro">
		<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{blog[post.lang].eyebrow}</p>
		<h1 class="display" id="post-title">{post.title}</h1>
		<p class="data"><time datetime={post.date}>{formatDay(post.date, post.lang)}</time></p>
	</header>
	<div class="yz-prose">
		{@render children()}
	</div>
</article>

<style>
	.intro {
		display: grid;
		gap: var(--space-16);
		padding-top: var(--space-96);
		padding-bottom: var(--space-48);
	}
	.intro h1,
	.intro p {
		margin: 0;
	}
	.intro h1 {
		max-width: var(--size-measure);
		color: var(--ink);
		text-wrap: balance;
	}
	.intro p {
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}
	@media (max-width: 639px) {
		.intro {
			padding-top: var(--space-64);
			padding-bottom: var(--space-32);
		}
	}
</style>
