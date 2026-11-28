<script lang="ts">
  // Self-hosted fonts (no requests to Google). Latin subset only, just the
  // weights the design uses.
  import '@fontsource/ibm-plex-sans/latin-400.css';
  import '@fontsource/ibm-plex-sans/latin-400-italic.css';
  import '@fontsource/ibm-plex-sans/latin-500.css';
  import '@fontsource/ibm-plex-sans/latin-600.css';
  import '@fontsource/ibm-plex-mono/latin-400.css';
  import '@fontsource/ibm-plex-mono/latin-500.css';
  import '../app.css';
  import * as Sentry from '@sentry/sveltekit';
  import { afterNavigate } from '$app/navigation';
  import Footer from './footer.svelte';
  import Header from './header.svelte';
  import { page } from '$app/state';

  let { children } = $props();

  let activeRoute = $derived(page.route.id?.split('/')[1] || '');

  // Runs after the initial hydration and after every client-side navigation.
  afterNavigate(() => {
    Sentry.metrics.count('page_views', 1);
  });
</script>

<div class="page wrap">
  <Header {activeRoute} />
  <main>
    {@render children()}
  </main>
  <Footer />
</div>

<style>
  .page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  main {
    flex: 1;
  }
</style>
