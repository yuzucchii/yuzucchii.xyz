<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { blog } from '$lib/copy/blog';
	import { formatDay } from '$lib/dates';
	import { langOf } from '$lib/i18n';
	import type { Post } from '$lib/posts';
	import { postGraph } from '$lib/structured-data';
	import { SITE_NAME } from '$lib/site';
	import Seo from './Seo.svelte';

	type Props = {
		post: Post;
		/** The post's text in the page's language, in plain HTML: Prose styles paragraphs, h2/h3, lists, quotes, code and images. */
		children: Snippet;
	};

	let { post, children }: Props = $props();

	const lang = $derived(langOf(page.url.pathname));
</script>

<!--
	Not one of the approved pages: the page for a real post, built from the Blog intro and the
	Prose component ("the post's own title is display, outside the prose block").
-->
<Seo
	title="{SITE_NAME}: {post.title[lang]}"
	description={post.summary[lang]}
	path="/blog/{post.slug}"
	type="article"
	published={post.date}
	jsonLd={postGraph(lang, post)}
/>

<article class="wrap post" aria-labelledby="post-title">
	<header class="intro">
		<p class="label" style="color: var(--ink-muted); text-transform: uppercase;">{blog[lang].eyebrow}</p>
		<h1 class="display" id="post-title">{post.title[lang]}</h1>
		<p class="data"><time datetime={post.date}>{formatDay(post.date, lang)}</time></p>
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
