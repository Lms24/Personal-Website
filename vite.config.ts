import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    // Must come before sveltekit()
    sentrySvelteKit({
      org: 'personal-frn',
      project: 'website'
    }),
    // Optimized images (AVIF/WebP, srcset) for <enhanced:img> and `?enhanced` imports
    enhancedImages(),
    tailwindcss(),
    // Blog posts in src/routes/blog/*.md (mdsvex 1.x is a Vite plugin, not a preprocessor)
    mdsvex({ extensions: ['.md'] }),
    sveltekit({
      adapter: adapter({ runtime: 'nodejs26.x' }),
      // SvelteKit's built-in OpenTelemetry spans; picked up by the Sentry SDK
      tracing: { server: true },
      // Nothing links to the sitemap, so the crawler needs to be told about it
      prerender: { entries: ['*', '/sitemap.xml'] },
      preprocess: vitePreprocess()
    })
  ]
});
