// @ts-expect-error mdsvex type definitions are not complete
import { mdsvex } from 'mdsvex';

import bunAdapter from '@sveltejs/adapter-bun';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { resolve } from 'path';

// Use Bun adapter for all environments in Docker
const adapter = bunAdapter();

export default defineConfig({
	plugins: [
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations
			// for more information about preprocessors
			preprocess: [vitePreprocess(), mdsvex()],
			// Intentionally empty - uses tsconfig.json exclusively
			extensions: ['.svelte', '.svx'],

			// Use Bun adapter
			adapter
		}),
		tailwindcss()
	],

	// Add logging to help diagnose issues
	logLevel: 'info',
	// Increase timeout for slow operations
	server: {
		hmr: {
			timeout: 60000
		},
		// Allow serving files from data-tools directory
		fs: {
			allow: [
				// Add the data-tools directory to the allow list
				resolve('./data-tools')
			]
		}
	},

	resolve: process.env.VITEST ? { conditions: ['browser'] } : undefined,

	// Fix dependency optimization issues
	optimizeDeps: {
		exclude: ['clsx']
	},

	// Configure external dependencies for build
	build: {
		rollupOptions: {
			external: ['typescript-json-schema']
		}
	},

	// Skip processing Bun-specific modules during build
	ssr: {
		noExternal: [],
		external: [
			// Skip Bun SQL modules during SSR build to prevent errors
			'**/sql.server.ts',
			'**/database/sql.server.ts'
		]
	}
});
