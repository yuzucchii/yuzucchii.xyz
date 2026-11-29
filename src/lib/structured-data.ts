/**
 * The JSON-LD every page puts in its head (through Seo.svelte), as one @graph per page. Nodes point at
 * each other by @id, so the person, the site, Duvet and Seyfert are each described once and named the
 * same way on every page, in both languages.
 */

import { about } from './copy/about';
import { portfolio } from './copy/portfolio';
import { duvetScreens, screenUrl } from './duvet-screens';
import { localize, type Lang } from './i18n';
import type { Post } from './posts';
import { LINKS, SHARE_IMAGE, SITE_NAME, absolute } from './site';

type Node = Record<string, unknown>;

const PERSON_ID = absolute('/#person');
const WEBSITE_ID = absolute('/#website');
const DUVET_ORG_ID = `${LINKS.duvet}/#organization`;
const DUVET_APP_ID = absolute('/portfolio#duvet');
const SEYFERT_ID = absolute('/portfolio#seyfert');

const ref = (id: string) => ({ '@id': id });

/** A page's URL in a language, which is also its @id. */
const pageUrl = (path: string, lang: Lang) => absolute(localize(path, lang));

/** The graph for one page: the site and the person always, then the page's own nodes. */
export function graph(lang: Lang, ...nodes: Node[]): Record<string, unknown> {
	return { '@context': 'https://schema.org', '@graph': [website(), person(lang), ...nodes] };
}

function website(): Node {
	return {
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		url: absolute('/'),
		name: SITE_NAME,
		inLanguage: ['en', 'es'],
		author: ref(PERSON_ID)
	};
}

function person(lang: Lang): Node {
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: SITE_NAME,
		url: absolute('/'),
		image: absolute('/images/avatar-192.jpg'),
		description: about[lang].description,
		jobTitle: lang === 'es' ? 'Fundador y desarrollador activo de Duvet' : 'Founder and active developer of Duvet',
		worksFor: ref(DUVET_ORG_ID),
		nationality: { '@type': 'Country', name: 'Colombia' },
		homeLocation: { '@type': 'Country', name: 'Colombia' },
		knowsLanguage: ['es', 'en'],
		knowsAbout: [
			'Software design',
			'User interface design',
			'TypeScript',
			'Dart',
			'Flutter',
			'Svelte',
			'Go',
			'Gleam',
			'Zig',
			'Haskell',
			'WebRTC',
			'Discord bots'
		],
		email: `mailto:${LINKS.email}`,
		sameAs: [LINKS.github, LINKS.x, LINKS.tuita]
	};
}

function duvetOrganization(): Node {
	return {
		'@type': 'Organization',
		'@id': DUVET_ORG_ID,
		name: 'Duvet',
		url: LINKS.duvet,
		founder: ref(PERSON_ID),
		sameAs: [LINKS.duvetSource]
	};
}

/** A web page of this site. */
function page(type: string, path: string, lang: Lang, name: string, description: string, extra: Node = {}): Node {
	return {
		'@type': type,
		'@id': pageUrl(path, lang),
		url: pageUrl(path, lang),
		name,
		description,
		inLanguage: lang,
		isPartOf: ref(WEBSITE_ID),
		...extra
	};
}

/** About me: a profile page about the person. */
export function aboutGraph(lang: Lang, name: string, description: string) {
	return graph(lang, page('ProfilePage', '/', lang, name, description, { mainEntity: ref(PERSON_ID) }), duvetOrganization());
}

/** Portfolio: Duvet, with every screenshot and its caption, and Seyfert. */
export function portfolioGraph(lang: Lang, name: string, description: string) {
	const copy = portfolio[lang];
	const duvet: Node = {
		'@type': 'SoftwareApplication',
		'@id': DUVET_APP_ID,
		name: 'Duvet',
		url: LINKS.duvet,
		downloadUrl: LINKS.duvetDownload,
		applicationCategory: 'CommunicationApplication',
		description: copy.duvet.lead,
		publisher: ref(DUVET_ORG_ID),
		screenshot: duvetScreens.map((screen) => ({
			'@type': 'ImageObject',
			contentUrl: absolute(screenUrl(screen.dark.src, 1920)),
			caption: screen.caption[lang],
			description: screen.dark.alt[lang],
			width: 1920,
			height: 1200
		}))
	};
	const seyfert: Node = {
		'@type': 'SoftwareSourceCode',
		'@id': SEYFERT_ID,
		name: 'Seyfert',
		url: LINKS.seyfert,
		codeRepository: LINKS.seyfert,
		programmingLanguage: 'TypeScript',
		description: copy.seyfert.summary[0],
		creator: ref(PERSON_ID),
		dateCreated: '2022-06-19'
	};
	return graph(
		lang,
		page('CollectionPage', '/portfolio', lang, name, description, {
			about: ref(PERSON_ID),
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: [ref(DUVET_APP_ID), ref(SEYFERT_ID)].map((item, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					item
				}))
			}
		}),
		duvetOrganization(),
		duvet,
		seyfert
	);
}

/** Contact: a contact page about the person, whose email and profiles are in the person node. */
export function contactGraph(lang: Lang, name: string, description: string) {
	return graph(lang, page('ContactPage', '/contact', lang, name, description, { mainEntity: ref(PERSON_ID) }));
}

/** The blog's @id in a language. */
const blogId = (lang: Lang) => pageUrl('/blog', lang);

/** The blog, with its posts. */
export function blogGraph(lang: Lang, name: string, description: string, posts: Post[]) {
	return graph(lang, {
		'@type': 'Blog',
		'@id': blogId(lang),
		url: blogId(lang),
		name,
		description,
		inLanguage: lang,
		isPartOf: ref(WEBSITE_ID),
		author: ref(PERSON_ID),
		blogPost: posts.map((post) => ({
			'@type': 'BlogPosting',
			'@id': pageUrl(`/blog/${post.slug}`, lang),
			headline: post.title[lang],
			datePublished: post.date
		}))
	});
}

/** One post, which names its twin in the other language. */
export function postGraph(lang: Lang, post: Post) {
	const path = `/blog/${post.slug}`;
	const other: Lang = lang === 'en' ? 'es' : 'en';
	return graph(lang, {
		'@type': 'BlogPosting',
		'@id': pageUrl(path, lang),
		url: pageUrl(path, lang),
		mainEntityOfPage: pageUrl(path, lang),
		headline: post.title[lang],
		description: post.summary[lang],
		datePublished: post.date,
		inLanguage: lang,
		image: SHARE_IMAGE.url,
		author: ref(PERSON_ID),
		publisher: ref(PERSON_ID),
		isPartOf: ref(blogId(lang)),
		// The English post is the original; the Spanish one is its translation.
		...(lang === 'en' ? { workTranslation: ref(pageUrl(path, other)) } : { translationOfWork: ref(pageUrl(path, other)) })
	});
}
