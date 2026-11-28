<script lang="ts">
  import { SITE_NAME, SITE_URL, type PageMeta } from '#lib/data/site.ts';

  interface Props {
    meta: Pick<PageMeta, 'path' | 'title' | 'description'> & { og?: string };
    type?: 'website' | 'article' | 'profile';
  }

  let { meta, type = 'website' }: Props = $props();

  let title = $derived(meta.title === SITE_NAME ? SITE_NAME : `${meta.title} · ${SITE_NAME}`);
  let url = $derived(new URL(meta.path, SITE_URL).href);
  let image = $derived(`${SITE_URL}/og/${meta.og ?? 'home'}.png`);
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={meta.description} />
  <link rel="canonical" href={url} />

  <meta property="og:type" content={type} />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={meta.description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={title} />
  <meta property="og:locale" content="en" />

  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
