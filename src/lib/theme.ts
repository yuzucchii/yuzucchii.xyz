/** The theme choice, in localStorage. src/app.html reads the same key before first paint. */
export const THEME_KEY = 'yz-theme';

export type ThemeMode = 'system' | 'light' | 'dark';

export function isThemeMode(value: unknown): value is ThemeMode {
	return value === 'system' || value === 'light' || value === 'dark';
}

/** The stored choice, or System when there's none (or storage is off). Browser only. */
export function storedThemeMode(): ThemeMode {
	try {
		const value = localStorage.getItem(THEME_KEY);
		return isThemeMode(value) ? value : 'system';
	} catch {
		return 'system';
	}
}
