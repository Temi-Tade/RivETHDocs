import { browser } from '$app/environment';

export type ThemePreference = 'light' | 'dark' | 'device';

const STORAGE_KEY = 'riveth-theme';

function getInitialPreference(): ThemePreference {
	if (!browser) return 'device';
	const stored = localStorage.getItem(STORAGE_KEY);
	if (stored === 'light' || stored === 'dark' || stored === 'device') {
		return stored;
	}
	return 'device';
}

function resolveIsDark(pref: ThemePreference): boolean {
	if (!browser) return false;
	if (pref === 'dark') return true;
	if (pref === 'light') return false;
	return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

class ThemeManager {
	preference = $state<ThemePreference>(getInitialPreference());
	resolvedDark = $state<boolean>(resolveIsDark(getInitialPreference()));
	private initialized = false;

	init() {
		if (!browser || this.initialized) return;
		this.initialized = true;

		this.apply(this.preference);

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		mediaQuery.addEventListener('change', () => {
			if (this.preference === 'device') {
				this.apply('device');
			}
		});
	}

	setTheme(next: ThemePreference) {
		this.preference = next;
		if (browser) {
			localStorage.setItem(STORAGE_KEY, next);
		}
		this.apply(next);
	}

	private apply(pref: ThemePreference) {
		if (!browser) return;
		const isDark = resolveIsDark(pref);
		this.resolvedDark = isDark;
		document.documentElement.classList.toggle('dark', isDark);
	}
}

export const themeManager = new ThemeManager();
