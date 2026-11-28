/// <reference types="vitest" />
// Configure Vitest (https://vitest.dev/config/)
import {defineConfig} from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
    build: {
        lib: {
            entry: 'src/index.ts',
            // ESM only. CommonJS consumers can still require() it on Node 22.12+.
            formats: ['es'],
            fileName: () => 'index.js'
        },
        rollupOptions: {
            external: ["crypto"],
        },
        sourcemap: true,
        target: 'node22'
    },
    plugins: [dts()]
});
