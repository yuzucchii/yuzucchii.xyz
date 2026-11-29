<script lang="ts">
	import { page } from '$app/state';
	import PostPage from '$lib/components/PostPage.svelte';
	import { langOf } from '$lib/i18n';
	import { getPost } from '$lib/posts';

	const post = getPost('how-this-site-is-built');
	const lang = $derived(langOf(page.url.pathname));
</script>

<PostPage {post}>
	{#if lang === 'es'}
		<p>
			Este sitio es un puñado de archivos. No hay un servidor detrás, ni base de datos, ni CMS, ni cookies. Cada
			página existe antes de que alguien la pida, y el hosting no hace nada más que entregar esos archivos. Ese era
			todo el encargo, y cada decisión de aquí en adelante sale de ahí.
		</p>

		<h2>Primero el diseño, al final el código</h2>
		<p>
			El diseño llegó en tres pasos, cada uno revisado antes del siguiente: tokens, luego componentes, luego páginas.
			El código vino después de los tres.
		</p>
		<ul>
			<li>
				<strong>Los tokens</strong> son las decisiones: colores, tipografía, espaciado, esquinas. Lima sobre fondos
				terrosos. Zilla Slab para las palabras, porque me gustan las slab serif y el sitio debería sonar como una
				persona, y Martian Mono para números y etiquetas. Esquinas rectas en todas partes, con los círculos reservados
				para las personas. Todo cabe en 105 líneas de propiedades personalizadas de CSS, con un juego claro y uno
				oscuro.
			</li>
			<li>
				<strong>Los componentes</strong> son clases de CSS simples, todas con el prefijo <code>yz-</code>: botones,
				enlaces, la navegación, el pie de página, cifras, etiquetas, el carrusel. Sin librería de componentes, sin
				framework de utilidades.
			</li>
			<li>
				<strong>Las páginas</strong> solo acomodan componentes. El CSS que es del sitio y no del sistema de diseño son
				14 líneas.
			</li>
		</ul>
		<p>
			La mayoría de los sitios van al revés: primero se construyen las páginas y después se saca de ellas un sistema de
			diseño, a medio terminar. Hacerlo en este orden significa que al código no le queda nada por decidir. Solo pone
			las cosas donde el diseño ya dice que van.
		</p>

		<h2>Estático de principio a fin</h2>
		<p>
			El sitio es SvelteKit 2 con Svelte 5 y TypeScript, con el adaptador estático. Cada ruta se prerenderiza al
			compilar, incluso las que no parecen páginas: los feeds RSS, el mapa del sitio y <code>llms.txt</code> son
			endpoints que se ejecutan una sola vez durante la compilación y se escriben como archivos.
		</p>
		<p>
			Está alojado en Cloudflare Workers, pero no hay ningún script de Worker, solo archivos estáticos. Cloudflare sirve
			los archivos de <code>build/</code> en mi dominio, le da a cualquier ruta desconocida la página 404 con un estado
			404 de verdad, y ordena las barras finales. La dirección de <code>workers.dev</code> y las URL de vista previa
			están apagadas, así que el sitio existe en una sola dirección.
		</p>
		<p>
			Sin servidor no hay nada que parchear, nada que escalar y nada que se rompa a las tres de la mañana. Publicar es
			compilar y subir.
		</p>

		<h2>Rápido sin esforzarse</h2>
		<ul>
			<li>
				Todo el CSS va incrustado en cada página, así que el navegador nunca espera una hoja de estilos para poder
				pintar.
			</li>
			<li>Las fuentes se sirven desde el propio sitio. La página nunca le habla a un CDN de fuentes.</li>
			<li>
				Una página pesa unos 18 a 22 KB de HTML por la red, y todo el sitio envía unos 53 KB de JavaScript,
				comprimidos.
			</li>
			<li>
				Funciona con JavaScript apagado. El carrusel se vuelve una fila que se desplaza de lado, y los controles que
				necesitan un script, como el selector de tema y el botón de copiar, no estorban.
			</li>
		</ul>
		<p>
			El tema recibe el mismo cuidado. Unas pocas líneas de script en la página se ejecutan antes de que se pinte
			nada, leen tu elección (claro, oscuro o el de tu sistema) y la ponen en <code>&lt;html&gt;</code>. Así no hay un
			destello blanco antes de que cargue el tema oscuro.
		</p>

		<h2>La compilación es la suite de pruebas</h2>
		<p>
			Un sitio personal no tiene equipo de QA, así que la compilación es estricta a propósito. El prerenderizado sigue
			cada enlace y cada imagen, y hace fallar la compilación cuando alguno no lleva a ninguna parte:
		</p>
		<ul>
			<li>Un enlace a un ancla que no existe hace fallar la compilación.</li>
			<li>
				Una imagen que falta hace fallar la compilación. Un script genera cada captura de pantalla a 1280, 1920 y 2880
				píxeles de ancho, y el prerenderizado sigue cada <code>srcset</code>.
			</li>
			<li><code>svelte-check</code> atrapa los errores de tipos antes de que publique.</li>
		</ul>
		<p>Si compila, nada en él está roto. Es la única garantía que le pido.</p>

		<h2>Generado, no mantenido</h2>
		<p>Todo lo que puede quedar desactualizado se calcula durante la compilación en vez de escribirse a mano.</p>
		<ul>
			<li>
				Los artículos son una lista en un archivo de TypeScript. La página del blog, los feeds RSS, el mapa del sitio y
				<code>llms.txt</code> leen de ella, así que un artículo nuevo aparece en todas partes a la vez. Los artículos en
				sí son HTML simple.
			</li>
			<li>
				El sitio está en inglés y en español. Las palabras de cada página viven en un solo archivo, con los dos idiomas
				uno al lado del otro, y TypeScript no compila si a la versión en español le falta algo.
			</li>
			<li>
				El pie de página dice cuándo se compiló el sitio y desde qué commit. La fecha es el día en Colombia, donde lo
				hago.
			</li>
			<li>
				El código QR de la página de contacto se calcula de antemano y se guarda como una lista de puntos. La página
				dibuja esos puntos y nada más, así que no envía ninguna librería de QR.
			</li>
		</ul>

		<h2>Sin cookies ni rastreadores</h2>
		<p>
			No hay analítica ni banner de consentimiento, porque no hay nada que consentir. Las páginas no ponen cookies y,
			salvo una excepción, no cargan nada de ningún otro lado.
		</p>
		<p>
			La excepción es a propósito: mis publicaciones de tuita. Tuita es una red social pequeña, y yo escribí su función
			para insertar publicaciones, para que las mías también pudieran vivir aquí. Aun así, el sitio no carga el script
			de tuita. El marco informa su propia altura con <code>postMessage</code>, la página escucha y lo redimensiona, y
			el tema viaja en la URL del marco para que combine con la página. Las inserciones son anónimas: no ponen cookies
			ni llevan ninguna cuenta.
		</p>

		<h2>Dependencias aburridas</h2>
		<p>
			El proyecto tiene doce dependencias, y todas son herramientas de compilación. Lo que llega al navegador es lo que
			producen al compilar. Cada una está fijada a una versión exacta, y el gestor de paquetes rechaza cualquier versión
			con menos de catorce días de publicada, incluidas las dependencias de las dependencias. Un paquete comprometido
			suele descubrirse en cuestión de días, y prefiero que lo descubran antes de que me llegue.
		</p>

		<p>
			Nada de esto es exótico. Archivos estáticos, compilaciones estrictas y menos piezas móviles son ideas viejas. Lo
			raro es un sitio que las sostenga hasta el final, y como este es mío, lo hace.
		</p>
	{:else}
		<p>
			This site is a handful of files. There's no server behind it, no database, no CMS and no cookies. Every page
			exists before anyone asks for it, and the hosting does nothing but hand those files out. That was the whole
			brief, and every decision below follows from it.
		</p>

		<h2>Design first, code last</h2>
		<p>
			The design came in three steps, each reviewed before the next: tokens, then components, then pages. Code came
			after all three.
		</p>
		<ul>
			<li>
				<strong>Tokens</strong> are the decisions: colours, type, spacing, corners. Lime on earthy grounds. Zilla Slab
				for words, because I like slab serifs and the site should sound like a person, and Martian Mono for numbers
				and labels. Crisp corners everywhere, with circles kept for people. It all fits in 105 lines of CSS custom
				properties, with a light and a dark set.
			</li>
			<li>
				<strong>Components</strong> are plain CSS classes, all prefixed <code>yz-</code>: buttons, links, the nav, the
				footer, stats, tags, the carousel. No component library, no utility framework.
			</li>
			<li>
				<strong>Pages</strong> only arrange components. The CSS that belongs to the site rather than to the design system
				is 14 lines.
			</li>
		</ul>
		<p>
			Most sites go the other way: pages get built and a design system is pulled out of them later, half-finished.
			Doing it in this order means the code has nothing left to decide. It only puts things where the design already
			says they go.
		</p>

		<h2>Static, all the way down</h2>
		<p>
			The site is SvelteKit 2 with Svelte 5 and TypeScript, on the static adapter. Every route is prerendered at build
			time, including the ones that don't look like pages: the RSS feeds, the sitemap and <code>llms.txt</code> are
			endpoints that run once during the build and are written out as files.
		</p>
		<p>
			It's hosted on Cloudflare Workers, but there's no Worker script, only static assets. Cloudflare serves the files
			in <code>build/</code> on my domain, gives any unknown path the 404 page with a real 404 status, and tidies
			trailing slashes. The <code>workers.dev</code> address and preview URLs are off, so the site exists at one address
			only.
		</p>
		<p>
			With no server there's nothing to patch, nothing to scale and nothing to break at three in the morning. A deploy
			is a build and an upload.
		</p>

		<h2>Fast without trying</h2>
		<ul>
			<li>
				All of the CSS is inlined into every page, so the browser never waits on a stylesheet before it can paint.
			</li>
			<li>Fonts are self-hosted. The page never talks to a font CDN.</li>
			<li>
				A page is about 18 to 22 KB of HTML over the wire, and the whole site ships about 53 KB of JavaScript,
				compressed.
			</li>
			<li>
				It works with JavaScript off. The carousel becomes a row you scroll sideways, and the controls that need a
				script, like the theme switch and the copy button, stay out of the way.
			</li>
		</ul>
		<p>
			The theme gets the same care. A few lines of inline script run before the first paint, read your choice (light,
			dark or your system's), and set it on <code>&lt;html&gt;</code>. That means no white flash before the dark theme
			loads.
		</p>

		<h2>The build is the test suite</h2>
		<p>
			A personal site has no QA team, so the build is strict on purpose. Prerendering follows every link and every
			image, and it fails the build when one goes nowhere:
		</p>
		<ul>
			<li>A link to an anchor that doesn't exist fails the build.</li>
			<li>
				A missing image fails the build. One script makes every screenshot at 1280, 1920 and 2880 pixels wide, and the
				prerender follows each <code>srcset</code>.
			</li>
			<li>Type errors are caught by <code>svelte-check</code> before I deploy.</li>
		</ul>
		<p>If it builds, nothing on it is broken. That's the only guarantee I need from it.</p>

		<h2>Generated, not maintained</h2>
		<p>Anything that can drift out of date is computed during the build instead of written by hand.</p>
		<ul>
			<li>
				The posts are one list in one TypeScript file. The blog page, the RSS feeds, the sitemap and
				<code>llms.txt</code> all read from it, so a new post shows up everywhere at once. The posts themselves are
				plain HTML.
			</li>
			<li>
				The site is in English and Spanish. Each page's words live in one file, both languages side by side, and
				TypeScript won't build if the Spanish is missing anything.
			</li>
			<li>
				The footer says when the site was built and from which commit. The date is the day in Colombia, where I make
				it.
			</li>
			<li>
				The QR code on the contact page is computed ahead of time and saved as a list of dots. The page draws those
				dots and nothing else, so it ships no QR library.
			</li>
		</ul>

		<h2>No cookies, no trackers</h2>
		<p>
			There's no analytics and no consent banner, because there's nothing to consent to. The pages set no cookies, and
			apart from one exception they load nothing from anywhere else.
		</p>
		<p>
			The exception is deliberate: my tuita posts. Tuita is a small social site, and I wrote its embed feature so that
			my posts could live here too. Even then, the site doesn't load tuita's script. The frame reports its own height
			with <code>postMessage</code>, the page listens and resizes it, and the theme rides along in the frame's URL so it
			matches the page. The embeds are anonymous: they set no cookies and carry no account.
		</p>

		<h2>Boring dependencies</h2>
		<p>
			The project has twelve dependencies, and all of them are build-time tools. What reaches the browser is their
			compiled output. Each is pinned to an exact version, and the package manager refuses any release less than
			fourteen days old, including dependencies of dependencies. A compromised package usually gets caught within days,
			and I'd rather it be caught before it reaches me.
		</p>

		<p>
			None of this is exotic. Static files, strict builds and fewer moving parts are old ideas. What's rare is a site
			that holds to them all the way, and since this one is mine, it does.
		</p>
	{/if}
</PostPage>
