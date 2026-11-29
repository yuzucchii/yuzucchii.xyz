<script lang="ts">
	import { page } from '$app/state';
	import { common } from '$lib/copy/common';
	import { LANGS, OG_LOCALES, langOf, localize } from '$lib/i18n';
	import { SHARE_IMAGE, SITE_NAME, absolute } from '$lib/site';

	type Props = {
		title: string;
		description: string;
		/**
		 * The page's English path ("/portfolio"), for the canonical URL and the links to its twin in the other
		 * language. Leave it out on pages search engines shouldn't index.
		 */
		path?: string;
		type?: 'website' | 'article';
		/** Publication day of an article, "YYYY-MM-DD". */
		published?: string;
		/** Structured data, written as a JSON-LD script. */
		jsonLd?: Record<string, unknown>;
	};

	let { title, description, path, type = 'website', published, jsonLd }: Props = $props();

	const lang = $derived(langOf(page.url.pathname));
	const url = $derived(path ? absolute(localize(path, lang)) : undefined);
	// "<" is escaped so no string in the data can close the script element early.
	const structured = $derived(
		jsonLd
			? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</` +
					'script>'
			: ''
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={SITE_NAME} />
	{#if path && url}
		<link rel="canonical" href={url} />
		<!-- Each page names itself and its twin, so search engines show the reader's language. -->
		{#each LANGS as other (other)}
			<link rel="alternate" hreflang={other} href={absolute(localize(path, other))} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={absolute(path)} />
		<meta property="og:url" content={url} />
	{:else}
		<meta name="robots" content="noindex" />
	{/if}
	<link rel="alternate" type="application/rss+xml" title={common[lang].feed.title} href={localize('/rss.xml', lang)} />
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content={OG_LOCALES[lang]} />
	{#each LANGS.filter((other) => other !== lang) as other (other)}
		<meta property="og:locale:alternate" content={OG_LOCALES[other]} />
	{/each}
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={SHARE_IMAGE.url} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content={String(SHARE_IMAGE.width)} />
	<meta property="og:image:height" content={String(SHARE_IMAGE.height)} />
	<meta property="og:image:alt" content={SHARE_IMAGE.alt[lang]} />
	{#if published}
		<meta property="article:published_time" content={published} />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={SHARE_IMAGE.url} />
	<meta name="twitter:image:alt" content={SHARE_IMAGE.alt[lang]} />
	{@html structured}
</svelte:head>
