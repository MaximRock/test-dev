// @ts-check

import react from '@astrojs/react';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import keystatic from '@keystatic/astro';

// https://astro.build/config
export default defineConfig({
	adapter: node({ mode: 'standalone' }),
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [react(), keystatic()],
});
