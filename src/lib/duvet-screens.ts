import type { Lang } from './i18n';

/**
 * The Duvet carousel on /portfolio: one entry per slide, in order. The design caps a carousel at
 * eight slides; the counter and the bars follow the length of this list.
 *
 * `dark.src` and `light.src` name images in static/images/duvet/. `bun run images` reads this
 * list (each `src: '…'` on its own line) and makes <src>-1280.jpg, <src>-1920.jpg and <src>-2880.jpg
 * from the 3840×2400 originals, <src>-bg.png, in ../screenshots/duvet/. The page shows whichever
 * image matches the theme. Alt text and captions are in both languages.
 */

export type ScreenImage = {
	/** Base file name, without the width and extension: "mac-chat-dark". */
	src: string;
	alt: Record<Lang, string>;
};

export type DuvetScreen = {
	id: string;
	dark: ScreenImage;
	light: ScreenImage;
	/** One plain line under the carousel while the slide is on screen, and the slide's figcaption. */
	caption: Record<Lang, string>;
};

export const duvetScreens: DuvetScreen[] = [
	{
		id: 'mac-chat',
		dark: {
			src: 'mac-chat-dark',
			alt: {
				en: "Duvet for Mac, dark theme: a design team's channel mid-conversation",
				es: 'Duvet para Mac, tema oscuro: el canal de un equipo de diseño en plena conversación'
			}
		},
		light: {
			src: 'mac-chat-light',
			alt: {
				en: "Duvet for Mac, light theme: a design team's channel mid-conversation",
				es: 'Duvet para Mac, tema claro: el canal de un equipo de diseño en plena conversación'
			}
		},
		caption: {
			en: 'Chat: a design team’s channel mid-conversation, with the real macOS glass sidebar.',
			es: 'Chat: el canal de un equipo de diseño en plena conversación, con la barra lateral de vidrio real de macOS.'
		}
	},
	{
		id: 'mac-voice',
		dark: {
			src: 'mac-voice-dark',
			alt: {
				en: 'Duvet for Mac, dark theme: a voice room with four people in it',
				es: 'Duvet para Mac, tema oscuro: una sala de voz con cuatro personas'
			}
		},
		light: {
			src: 'mac-voice-light',
			alt: {
				en: 'Duvet for Mac, light theme: a voice room with four people in it',
				es: 'Duvet para Mac, tema claro: una sala de voz con cuatro personas'
			}
		},
		caption: {
			en: 'Voice room: four people in, one muted, one deafened.',
			es: 'Sala de voz: cuatro personas, una silenciada y otra ensordecida.'
		}
	},
	{
		id: 'mac-switcher',
		dark: {
			src: 'mac-switcher-dark',
			alt: {
				en: 'Duvet for Mac, dark theme: the quick switcher listing rooms, chats and spaces',
				es: 'Duvet para Mac, tema oscuro: el selector rápido con salas, chats y espacios'
			}
		},
		light: {
			src: 'mac-switcher-light',
			alt: {
				en: 'Duvet for Mac, light theme: the quick switcher listing rooms, chats and spaces',
				es: 'Duvet para Mac, tema claro: el selector rápido con salas, chats y espacios'
			}
		},
		caption: {
			en: 'Quick switcher: every room, chat and space, one shortcut away.',
			es: 'Selector rápido: cada sala, chat y espacio, a un atajo de distancia.'
		}
	},
	{
		id: 'mac-chats',
		dark: {
			src: 'mac-chats-dark',
			alt: {
				en: 'Duvet for Mac, dark theme: a direct message open beside the list of chats',
				es: 'Duvet para Mac, tema oscuro: un mensaje directo abierto junto a la lista de chats'
			}
		},
		light: {
			src: 'mac-chats-light',
			alt: {
				en: 'Duvet for Mac, light theme: a direct message open beside the list of chats',
				es: 'Duvet para Mac, tema claro: un mensaje directo abierto junto a la lista de chats'
			}
		},
		caption: {
			en: 'Direct messages: a quick call planned before crit.',
			es: 'Mensajes directos: una llamada rápida antes de la revisión de diseño.'
		}
	},
	{
		id: 'mac-profile',
		dark: {
			src: 'mac-profile-dark',
			alt: {
				en: "Duvet for Mac, dark theme: a member's profile card open over a channel",
				es: 'Duvet para Mac, tema oscuro: la tarjeta de perfil de un miembro, abierta sobre un canal'
			}
		},
		light: {
			src: 'mac-profile-light',
			alt: {
				en: "Duvet for Mac, light theme: a member's profile card open over a channel",
				es: 'Duvet para Mac, tema claro: la tarjeta de perfil de un miembro, abierta sobre un canal'
			}
		},
		caption: {
			en: 'Profile card: about, activity and roles, one click from the member list.',
			es: 'Tarjeta de perfil: información, actividad y roles, a un clic de la lista de miembros.'
		}
	},
	{
		id: 'iphone-conversation',
		dark: {
			src: 'iphone-conversation-dark',
			alt: {
				en: "Duvet for iPhone, dark theme: a design team's channel mid-conversation",
				es: 'Duvet para iPhone, tema oscuro: el canal de un equipo de diseño en plena conversación'
			}
		},
		light: {
			src: 'iphone-conversation-light',
			alt: {
				en: "Duvet for iPhone, light theme: a design team's channel mid-conversation",
				es: 'Duvet para iPhone, tema claro: el canal de un equipo de diseño en plena conversación'
			}
		},
		caption: {
			en: 'Chat on iPhone: the same channel, with its link, reactions and names.',
			es: 'Chat en iPhone: el mismo canal, con su enlace, sus reacciones y los nombres.'
		}
	},
	{
		id: 'iphone-chats',
		dark: {
			src: 'iphone-chats-dark',
			alt: {
				en: 'Duvet for iPhone, dark theme: the Chats tab, with friends online and a live voice room',
				es: 'Duvet para iPhone, tema oscuro: la pestaña Chats, con amigos en línea y una sala de voz en vivo'
			}
		},
		light: {
			src: 'iphone-chats-light',
			alt: {
				en: 'Duvet for iPhone, light theme: the Chats tab, with friends online and a live voice room',
				es: 'Duvet para iPhone, tema claro: la pestaña Chats, con amigos en línea y una sala de voz en vivo'
			}
		},
		caption: {
			en: 'Chats on iPhone: friends online, the live Crit room, then recent conversations.',
			es: 'Chats en iPhone: amigos en línea, la sala Crit en vivo y luego las conversaciones recientes.'
		}
	},
	{
		id: 'iphone-space',
		dark: {
			src: 'iphone-space-dark',
			alt: {
				en: "Duvet for iPhone, dark theme: a space's home, with its live voice room and its rooms",
				es: 'Duvet para iPhone, tema oscuro: el inicio de un espacio, con su sala de voz en vivo y sus salas'
			}
		},
		light: {
			src: 'iphone-space-light',
			alt: {
				en: "Duvet for iPhone, light theme: a space's home, with its live voice room and its rooms",
				es: 'Duvet para iPhone, tema claro: el inicio de un espacio, con su sala de voz en vivo y sus salas'
			}
		},
		caption: {
			en: 'A space on iPhone: the live Crit room to join, and each room’s latest message.',
			es: 'Un espacio en iPhone: la sala Crit en vivo para unirse, y el último mensaje de cada sala.'
		}
	}
];

/** The widths `bun run images` makes for every screen. */
export const SCREEN_WIDTHS = [1280, 1920, 2880] as const;

/** The URL of one size of a screen image. */
export function screenUrl(src: string, width: number): string {
	return `/images/duvet/${src}-${width}.jpg`;
}

/** The srcset for a screen image, from 1280 to 2880 pixels wide. */
export function screenSrcset(src: string): string {
	return SCREEN_WIDTHS.map((width) => `${screenUrl(src, width)} ${width}w`).join(', ');
}
