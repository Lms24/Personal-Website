<script lang="ts">
  import Seo from '#lib/components/Seo.svelte';
  import { PAGES } from '#lib/data/site.ts';
  import { talks } from '#lib/data/talks.ts';
  import stageWide from '#lib/assets/ls-svelte-summit-1-2.jpg?enhanced&w=1600;960';
  import stageSquare from '#lib/assets/ls-svelte-summit-1-1.jpg?enhanced&w=720;480';

  const years = talks.map((t) => t.date.slice(0, 4));
  const span = `${years[years.length - 1]} – ${years[0]}`;

  // Art direction: wide crop on desktop, square crop on phones. <enhanced:img>
  // can't switch crops by media query, so the wide sources are added by hand.
  const wideSources = Object.entries(stageWide.sources) as [string, string][];
  const squareSources = Object.entries(stageSquare.sources) as [string, string][];
</script>

<Seo meta={PAGES.talks} />

<div class="page-intro">
  <h1 class="page-title">Talks</h1>
  <p class="page-lede">
    Sometimes I get over my fear of public speaking and give talks about Svelte, observability or
    testing. Slides and recordings are linked where they exist.
  </p>
  <figure>
    <picture>
      {#each wideSources as [format, srcset] (format)}
        <source
          media="(min-width: 761px)"
          type="image/{format}"
          {srcset}
          sizes="(min-width: 980px) 916px, 100vw"
        />
      {/each}
      <source media="(min-width: 761px)" srcset={stageWide.img.src} />
      {#each squareSources as [format, srcset] (format)}
        <source type="image/{format}" {srcset} sizes="calc(100vw - 40px)" />
      {/each}
      <img
        src={stageSquare.img.src}
        width={stageSquare.img.w}
        height={stageSquare.img.h}
        alt="Lukas Stracke on stage at Svelte Summit 2025"
        fetchpriority="high"
      />
    </picture>
    <figcaption class="mono">
      Svelte Summit 2025 · Photo by <a class="link" href="https://ermeen.com">Ermeen</a>
    </figcaption>
  </figure>
</div>

<div class="list-head label">
  <span>{talks.length} talks</span><span>{span}</span>
</div>

<ol class="talks">
  {#each talks as talk (talk.id)}
    <li class="talk" id={talk.id}>
      <div class="when">
        <time class="mono" datetime={talk.date}>{talk.date}</time>
        <span class="venue">{talk.venue}</span>
        <span class="kind">{talk.kind}</span>
      </div>
      <div class="what">
        <h2>{talk.title}</h2>
        <p>{talk.description}</p>
        <div class="links mono">
          {#if talk.slides}<a href={talk.slides} target="_blank" rel="external noopener">
              Slides ↗
            </a>{/if}
          {#if talk.video}<a href={talk.video} target="_blank" rel="external noopener">
              Video ↗
            </a>{/if}
          {#if talk.event}<a href={talk.event} target="_blank" rel="external noopener">
              Event ↗
            </a>{/if}
          {#if talk.post}<a href={talk.post} target="_blank" rel="external noopener">
              Blog post ↗
            </a>{/if}
        </div>
      </div>
    </li>
  {/each}
</ol>

<style>
  figure {
    margin: 40px 0 0;
  }
  img {
    width: 100%;
    height: auto;
    max-height: 380px;
    object-fit: cover;
    object-position: center 60%;
    border-radius: 4px;
    display: block;
  }
  figcaption {
    margin-top: 8px;
    font-size: 11.5px;
    color: var(--muted);
  }

  .list-head {
    display: flex;
    justify-content: space-between;
    padding-block: 12px;
    border-top: 1px solid var(--line);
  }

  .talks {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .talk {
    display: grid;
    grid-template-columns: var(--rail) minmax(0, 1fr);
    align-items: baseline;
    gap: var(--gap);
    padding-block: 28px;
    border-top: 1px solid var(--line);
    scroll-margin-top: 24px;
  }
  .talk:target h2 {
    color: var(--accent);
  }
  .when {
    display: grid;
    gap: 2px;
  }
  time {
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }
  .venue {
    font-size: 15px;
  }
  .kind {
    font-size: 13px;
    color: var(--muted);
  }
  .what {
    min-width: 0;
    max-width: 62ch;
  }
  h2 {
    margin: 0;
    font-size: 19px;
    line-height: 1.4;
    font-weight: 500;
    letter-spacing: -0.01em;
    text-wrap: balance;
  }
  .what p {
    margin: 8px 0 0;
    color: var(--muted);
    line-height: 1.6;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
    margin-top: 12px;
    font-size: 12.5px;
  }
  .links:empty {
    display: none;
  }
  .links a {
    color: var(--muted);
    transition: color 150ms ease;
  }
  .links a:hover {
    color: var(--accent);
  }

  @media (max-width: 760px) {
    figure {
      margin-top: 28px;
    }
    .talk {
      grid-template-columns: 1fr;
      gap: 10px;
      padding-block: 24px;
    }
    .when {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 10px;
      align-items: baseline;
    }
    .venue,
    .kind {
      font-size: 13px;
    }
    .venue::before,
    .kind::before {
      content: '·';
      margin-right: 10px;
      color: var(--muted);
    }
  }
</style>
