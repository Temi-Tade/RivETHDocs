import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import { sveltekit } from '@sveltejs/kit/vite';

function safeSvelteKitFetcher(): Plugin {
	return {
		name: 'safe-sveltekit-fetcher',
		enforce: 'pre',
		transform(code, id) {
			const cleanId = id.split('?')[0];
			if (cleanId.includes('@sveltejs/kit') && cleanId.endsWith('runtime/client/fetcher.js')) {
				return {
					code: code
						.replaceAll(
							'\twindow.fetch = (input, init) => {',
							'\ttry { window.fetch = (input, init) => {'
						)
						.replaceAll(
							'\t\treturn native_fetch(input, init);\n\t};',
							'\t\treturn native_fetch(input, init);\n\t}; } catch {}'
						),
					map: null
				};
			}
		}
	};
}

export default defineConfig({
	plugins: [safeSvelteKitFetcher(), tailwindcss(), sveltekit()],
	server: {
		host: '0.0.0.0',
		port: 3000,
		allowedHosts: true
	},
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'client',
					browser: {
						enabled: true,
						provider: playwright(),
						instances: [{ browser: 'chromium', headless: true }]
					},
					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: ['src/lib/server/**']
				}
			},
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
