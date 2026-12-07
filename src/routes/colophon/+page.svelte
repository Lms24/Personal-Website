<script lang="ts">
  import { resolve } from '$app/paths';
  import Row from '#lib/components/Row.svelte';
  import Section from '#lib/components/Section.svelte';
  import Seo from '#lib/components/Seo.svelte';
  import WebVitals from '#lib/components/WebVitals.svelte';
  import { PAGES, REPO_URL } from '#lib/data/site.ts';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let shortSha = $derived(data.build.sha?.slice(0, 7));
  let builtOn = $derived(data.build.date.slice(0, 10));
</script>

<Seo meta={PAGES.colophon} />

<div class="page-intro">
  <h1 class="page-title">Colophon</h1>
  <p class="page-lede">
    How this site is built, and how it keeps an eye on itself. I work on observability for a living,
    so this site is monitored the same way I'd recommend for any SvelteKit app.
  </p>
</div>

<Section label="Your visit">
  <WebVitals />
</Section>

<Section label="Observability">
  <div class="prose-block">
    <p>
      The <a class="link" href="https://docs.sentry.io/platforms/javascript/guides/sveltekit/">
        Sentry SvelteKit SDK
      </a>
      runs in the browser and on the server. In the browser, it reports errors and traces every page load
      and client-side navigation, including the Web Vitals above.
    </p>
    <p>
      On the server, it picks up
      <a class="link" href="https://svelte.dev/docs/kit/observability">
        SvelteKit's built-in OpenTelemetry spans.
      </a>. Something I
      <a
        class="link"
        href="https://svelte.dev/blog/sveltekit-integrated-observability#Acknowledgements"
      >
        may have helped
      </a>
      get into SvelteKit a while ago. I pitched simpler observability for SvelteKit to the Svelte team
      in
      <a class="link" href={resolve('/talks#tracing-the-slowdown')}> my Svelte Summit talk </a>, and
      wrote about how it turned out in
      <a class="link" href="https://blog.sentry.io/sveltekit-observability-just-got-10x-better/">
        SvelteKit observability just got 10x better
      </a>.
    </p>
    <p>
      The SDK doesn't set cookies, and it's configured not to collect user info, cookies or request
      bodies.
    </p>
  </div>
</Section>

<Section label="Stack">
  {#each data.stack as item (item.pkg)}
    <Row title={item.name} href={item.href} aside={item.version} />
  {/each}
</Section>

<Section label="Build">
  <dl class="facts">
    <dt class="label">Commit</dt>
    <dd class="mono">
      {#if data.build.sha}
        <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external -->
        <a class="link" href="{REPO_URL}/commit/{data.build.sha}">{shortSha}</a>
      {:else}
        unknown
      {/if}
    </dd>
    <dt class="label">Built on</dt>
    <dd class="mono"><time datetime={data.build.date}>{builtOn}</time></dd>
    <dt class="label">Built with</dt>
    <dd class="mono">Node {data.build.node}</dd>
    <dt class="label">Rendering</dt>
    <dd>Every page is prerendered to static HTML, then hydrated in the browser.</dd>
    <dt class="label">Hosting</dt>
    <dd>Vercel</dd>
    <dt class="label">Checks</dt>
    <dd>
      Every push runs Playwright end-to-end and axe accessibility tests, plus Lighthouse with
      performance and page weight budgets.
    </dd>
    <dt class="label">Source</dt>
    <dd>
      <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external -->
      <a class="link" href={REPO_URL}>GitHub</a>
    </dd>
  </dl>
</Section>

<style>
  .prose-block {
    display: grid;
    gap: 14px;
    max-width: 62ch;
  }
  .prose-block p {
    margin: 0;
  }
  .facts {
    display: grid;
    grid-template-columns: 120px minmax(0, 1fr);
    align-items: baseline;
    gap: 10px 16px;
    margin: 0;
    font-size: 15px;
  }
  .facts dd {
    margin: 0;
    max-width: 62ch;
  }
  .facts dd.mono {
    font-size: 13.5px;
  }
  @media (max-width: 760px) {
    .facts {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .facts dd {
      margin-bottom: 12px;
    }
  }
</style>
