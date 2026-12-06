<script lang="ts">
  import Section from '#lib/components/Section.svelte';
  import SentryLogo from '#lib/components/sentry.svelte';
  import {
    ANGULAR,
    CLOUDFLARE_WORKERS,
    FIREBASE,
    GRADLE,
    HAMCREST,
    JAVA,
    JAVASCRIPT,
    JUNIT,
    MATERIAL,
    NODEJS,
    PIT,
    PLAYWRIGHT,
    PWA,
    SVELTE,
    SVELTEKIT,
    TAILWIND,
    TYPESCRIPT,
    VITEST,
    VUE
  } from '#lib/misc/tags.ts';
  import type { Tag } from '#lib/misc/tags.ts';
  import Seo from '#lib/components/Seo.svelte';
  import { PAGES } from '#lib/data/site.ts';
  import henriLogo from '#lib/assets/henri.png?enhanced&w=224;112';
  import cliftyLogo from '#lib/assets/clifty-logo.png?enhanced&w=224;112';

  const names = (tags: Tag[]) => tags.map((t) => t.name);

  const stacks = {
    sentry: names([
      TYPESCRIPT,
      JAVASCRIPT,
      NODEJS,
      ANGULAR,
      SVELTE,
      VUE,
      VITEST,
      PLAYWRIGHT,
    ]),
    hausnummer: names([SVELTEKIT, TYPESCRIPT, VITEST, CLOUDFLARE_WORKERS]),
    henri: names([ANGULAR, TYPESCRIPT, PWA, FIREBASE, NODEJS, MATERIAL, TAILWIND]),
    clifty: names([TYPESCRIPT, VITEST]),
    jsr: names([JAVA, JUNIT, HAMCREST, PIT, GRADLE])
  };
</script>

<Seo meta={PAGES.work} />

<div class="page-intro">
  <h1 class="page-title">Work</h1>
  <p class="page-lede">Things I've built, at work or on the side.</p>
</div>

<div class="work">
  <Section label="Sentry JS SDKs" id="sentry-js-sdks">
    {#snippet rail()}
      <div class="tile sentry"><SentryLogo /></div>
    {/snippet}
    <div class="project">
      <p class="lead">
        The SDKs that connect JavaScript applications to Sentry.
      </p>
      <p>
        Every Sentry user starts by adding an SDK to their app. Together with my team, I maintain the
        25+ JavaScript SDKs that cover the popular frontend, backend and meta frameworks. 
        In my years, I've touched every part of this code base but our Angular, Svelte and browser SDKs will
        always have a special place in my heart.
        Currently downloaded more than <a class="link" href="https://npmtrends.com/@sentry/core">100M times</a> per week.
      </p>
      <ul class="tags">
        {#each stacks.sentry as tag (tag)}<li>{tag}</li>{/each}
      </ul>
      <div class="links mono">
        <a href="https://github.com/getsentry/sentry-javascript" target="_blank" rel="noopener">
          GitHub ↗
        </a>
        <a href="https://sentry.io/welcome/" target="_blank" rel="noopener">sentry.io ↗</a>
      </div>
    </div>
  </Section>

  <Section label="Henri" id="henri">
    {#snippet rail()}
      <div class="tile">
        <enhanced:img
          src={henriLogo}
          alt=""
          sizes="(max-width: 760px) 56px, 112px"
          loading="lazy"
        />
      </div>
    {/snippet}
    <div class="project">
      <p class="lead">
        An app for EMTs and paramedics to track shift and call statistics.
      </p>
      <p>
        Henri users track their shifts and calls and get statistics about the nature of their work. Henri was started by <a
          class="link"
          href="https://markusdeutsch.at"
        >
          Markus Deutsch
        </a>, who builds the Android app. I joined to build a platform-independent progressive web
        app on Angular and Firebase.
        I've been using this app myself for 5+ years to track my ambulance service shifts.
      </p>
      <ul class="tags">
        {#each stacks.henri as tag (tag)}<li>{tag}</li>{/each}
      </ul>
      <div class="links mono">
        <a href="https://henri.live" target="_blank" rel="noopener">henri.live ↗</a>
      </div>
    </div>
  </Section>

  <Section label="Hausnummer" id="hausnummer">
    {#snippet rail()}
      <div class="tile hausnummer">
        <!-- The site's own house logo -->
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M4 15 16 5l12 10v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="#2f6f5e" />
          <path d="M12 28v-7a4 4 0 0 1 8 0v7" fill="#fff" />
        </svg>
      </div>
    {/snippet}
    <div class="project">
      <p class="lead">
        Get a "Hausnummer" for loan and mortgage margins in Austria.
      </p>
      <p>
        Hausmunner (roughly "ballpark figure” in english) tells you all about the loan conditions when buying a house in Austria: the maximum
        purchase price, loan and monthly payment, for any loan term and rate type. All based on your income 
        and savings. I built this app after getting frustrated from intransparent listings and incorrect online calculators.
        Once I learnt that <a class="link" href="https://hausnummer.at">hausnummer.at</a> was up for grabs,
        I had to publish it.
      </p>
      <ul class="tags">
        {#each stacks.hausnummer as tag (tag)}<li>{tag}</li>{/each}
      </ul>
      <div class="links mono">
        <a href="https://hausnummer.at" target="_blank" rel="noopener">hausnummer.at ↗</a>
        <a href="https://github.com/Lms24/hausnummer" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </div>
  </Section>

  <Section label="Clifty" id="clifty">
    {#snippet rail()}
      <div class="tile full">
        <enhanced:img
          src={cliftyLogo}
          alt=""
          sizes="(max-width: 760px) 56px, 112px"
          loading="lazy"
        />
      </div>
    {/snippet}
    <div class="project">
      <p class="lead">A small library for e2e-testing CLI applications in JavaScript.</p>
      <p>
        I wrote Clifty while looking for a good way to end-to-end test a CLI that asks for user
        input. The existing options didn't convince me, so I published my own.
      </p>
      <ul class="tags">
        {#each stacks.clifty as tag (tag)}<li>{tag}</li>{/each}
      </ul>
      <div class="links mono">
        <a href="https://github.com/lms24/clifty" target="_blank" rel="noopener">GitHub ↗</a>
        <a href="https://www.npmjs.com/package/clifty" target="_blank" rel="noopener">npm ↗</a>
      </div>
    </div>
  </Section>

  <Section label="JSR" id="jsr">
    {#snippet rail()}
      <div class="tile mark mono" aria-hidden="true">jsr</div>
    {/snippet}
    <div class="project">
      <p class="lead">
        The Java Test Suite Reduction framework.
      </p>
      <p>
        I built JSR for my Master's thesis, which compared test suite reduction across coverage
        metrics and reduction algorithms. JSR  finds redundant and obsolete test cases in Java test
        suites. It's open source, and several TU Graz students have since
        extended it with new features and algorithms in their own theses.
        It also helped me land my first full time job, so there's that :)
      </p>
      <ul class="tags">
        {#each stacks.jsr as tag (tag)}<li>{tag}</li>{/each}
      </ul>
      <div class="links mono">
        <a href="https://github.com/lms24/jsr" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </div>
  </Section>
</div>

<style>
  /* Rail: logo tile under the project name */
  .tile {
    width: 112px;
    aspect-ratio: 1;
    margin-top: 16px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--chip);
    display: grid;
    place-items: center;
    overflow: hidden;
  }
  .tile :global(picture) {
    display: contents;
  }
  /* :global because <enhanced:img> generates the <img> */
  .tile :global(img) {
    width: 72%;
    height: 72%;
    object-fit: contain;
  }
  .tile.full :global(img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .tile.sentry {
    color: var(--fg);
  }
  .tile.sentry :global(svg) {
    width: 50%;
  }
  .tile.hausnummer svg {
    width: 56%;
    height: 56%;
  }
  .tile.mark {
    font-size: 26px;
    font-weight: 500;
    letter-spacing: -0.02em;
    color: var(--fg);
  }

  /* Body */
  .project {
    display: grid;
    gap: 12px;
    max-width: 62ch;
  }
  .project p {
    margin: 0;
  }
  .project p:not(.lead) {
    color: var(--muted);
    font-size: 15px;
  }
  .lead {
    font-size: 17px;
    line-height: 1.55;
    text-wrap: pretty;
  }
  .tags {
    list-style: none;
    margin: 4px 0 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .tags li {
    font-family: var(--font-mono);
    font-size: 12px;
    padding: 2px 8px;
    border-radius: 3px;
    background: var(--chip);
    color: var(--muted);
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
    font-size: 12.5px;
  }
  .links a {
    color: var(--muted);
    transition: color 150ms ease;
  }
  .links a:hover {
    color: var(--accent);
  }

  @media (max-width: 760px) {
    /* On phones the rail turns into a compact header: tile left, name right */
    .work :global(.rail) {
      display: grid;
      grid-template-columns: 56px minmax(0, 1fr);
      column-gap: 14px;
      align-items: center;
    }
    .tile {
      width: 56px;
      margin-top: 0;
      grid-column: 1;
      grid-row: 1;
    }
    .work :global(.rail h2) {
      grid-column: 2;
      grid-row: 1;
    }
    .work :global(.sec) {
      gap: 16px;
    }
  }
</style>
