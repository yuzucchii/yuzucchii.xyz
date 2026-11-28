/**
 * The Duvet carousel on /portfolio: one entry per slide, in order. The design caps a carousel at
 * eight slides; the counter and the bars follow the length of this list.
 *
 * `dark.src` and `light.src` name images in static/images/duvet/. `bun run images` reads this
 * list and makes <src>-1280.jpg, <src>-1920.jpg and <src>-2880.jpg from the 3840×2400 originals,
 * <src>-bg.png, in ../screenshots/duvet/. The page shows whichever image matches the theme.
 */

export type ScreenImage = {
	/** Base file name, without the width and extension: "mac-chat-dark". */
	src: string;
	alt: string;
};

export type DuvetScreen = {
	id: string;
	dark: ScreenImage;
	light: ScreenImage;
	/** One plain line under the carousel while the slide is on screen. */
	caption: string;
};

export const duvetScreens: DuvetScreen[] = [
	{
		id: 'mac-chat',
		dark: {
			src: 'mac-chat-dark',
			alt: "Duvet for Mac, dark theme: a design team's channel mid-conversation"
		},
		light: {
			src: 'mac-chat-light',
			alt: "Duvet for Mac, light theme: a design team's channel mid-conversation"
		},
		caption: 'Chat: a design team’s channel mid-conversation, with the real macOS glass sidebar.'
	},
	{
		id: 'mac-voice',
		dark: {
			src: 'mac-voice-dark',
			alt: 'Duvet for Mac, dark theme: a voice room with four people in it'
		},
		light: {
			src: 'mac-voice-light',
			alt: 'Duvet for Mac, light theme: a voice room with four people in it'
		},
		caption: 'Voice room: four people in, one muted, one deafened.'
	},
	{
		id: 'mac-switcher',
		dark: {
			src: 'mac-switcher-dark',
			alt: 'Duvet for Mac, dark theme: the quick switcher listing rooms, chats and spaces'
		},
		light: {
			src: 'mac-switcher-light',
			alt: 'Duvet for Mac, light theme: the quick switcher listing rooms, chats and spaces'
		},
		caption: 'Quick switcher: every room, chat and space, one shortcut away.'
	},
	{
		id: 'mac-chats',
		dark: {
			src: 'mac-chats-dark',
			alt: 'Duvet for Mac, dark theme: a direct message open beside the list of chats'
		},
		light: {
			src: 'mac-chats-light',
			alt: 'Duvet for Mac, light theme: a direct message open beside the list of chats'
		},
		caption: 'Direct messages: a quick call planned before crit.'
	},
	{
		id: 'mac-profile',
		dark: {
			src: 'mac-profile-dark',
			alt: "Duvet for Mac, dark theme: a member's profile card open over a channel"
		},
		light: {
			src: 'mac-profile-light',
			alt: "Duvet for Mac, light theme: a member's profile card open over a channel"
		},
		caption: 'Profile card: about, activity and roles, one click from the member list.'
	},
	{
		id: 'iphone-conversation',
		dark: {
			src: 'iphone-conversation-dark',
			alt: "Duvet for iPhone, dark theme: a design team's channel mid-conversation"
		},
		light: {
			src: 'iphone-conversation-light',
			alt: "Duvet for iPhone, light theme: a design team's channel mid-conversation"
		},
		caption: 'Chat on iPhone: the same channel, with its link, reactions and names.'
	},
	{
		id: 'iphone-chats',
		dark: {
			src: 'iphone-chats-dark',
			alt: 'Duvet for iPhone, dark theme: the Chats tab, with friends online and a live voice room'
		},
		light: {
			src: 'iphone-chats-light',
			alt: 'Duvet for iPhone, light theme: the Chats tab, with friends online and a live voice room'
		},
		caption: 'Chats on iPhone: friends online, the live Crit room, then recent conversations.'
	},
	{
		id: 'iphone-space',
		dark: {
			src: 'iphone-space-dark',
			alt: "Duvet for iPhone, dark theme: a space's home, with its live voice room and its rooms"
		},
		light: {
			src: 'iphone-space-light',
			alt: "Duvet for iPhone, light theme: a space's home, with its live voice room and its rooms"
		},
		caption: 'A space on iPhone: the live Crit room to join, and each room’s latest message.'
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
