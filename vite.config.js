import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the site works on any host, including a sub-folder such as GitHub Pages.
export default defineConfig({ base: './', plugins: [react()] });
