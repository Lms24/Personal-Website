<script lang="ts">
  import { onMount } from 'svelte';

  /*
   * Live Core Web Vitals of the visitor's own page load, read straight from
   * the browser's Performance APIs. These are the same signals the Sentry SDK
   * sends for every visit, but simplified: CLS is the plain sum of shifts and
   * INP is the slowest interaction so far (close to the real thing on a page
   * this small).
   */

  type Key = 'TTFB' | 'FCP' | 'LCP' | 'CLS' | 'INP';
  type Metric = {
    key: Key;
    name: string;
    /** Upper bound for "good" and for "needs improvement" */
    good: number;
    poor: number;
    unit: 'ms' | '';
  };

  const METRICS: Metric[] = [
    { key: 'TTFB', name: 'Time to first byte', good: 800, poor: 1800, unit: 'ms' },
    { key: 'FCP', name: 'First contentful paint', good: 1800, poor: 3000, unit: 'ms' },
    { key: 'LCP', name: 'Largest contentful paint', good: 2500, poor: 4000, unit: 'ms' },
    { key: 'CLS', name: 'Cumulative layout shift', good: 0.1, poor: 0.25, unit: '' },
    { key: 'INP', name: 'Interaction to next paint', good: 200, poor: 500, unit: 'ms' }
  ];

  let values: Record<Key, number | undefined> = $state({
    TTFB: undefined,
    FCP: undefined,
    LCP: undefined,
    CLS: undefined,
    INP: undefined
  });
  let unsupported: Partial<Record<Key, boolean>> = $state({});
  let landing: string | undefined = $state();
  let mounted = $state(false);

  function rating(m: Metric, v: number) {
    return v <= m.good ? 'good' : v <= m.poor ? 'needs improvement' : 'poor';
  }

  function format(m: Metric, v: number) {
    return m.unit === 'ms' ? `${Math.round(v).toLocaleString('en')} ms` : v.toFixed(3);
  }

  onMount(() => {
    mounted = true;
    const observers: PerformanceObserver[] = [];
    const supported = PerformanceObserver.supportedEntryTypes ?? [];

    function observe(
      type: string,
      key: Key,
      onEntries: (entries: PerformanceEntry[]) => void,
      extra: Record<string, unknown> = {}
    ) {
      if (!supported.includes(type)) {
        unsupported[key] = true;
        return;
      }
      const po = new PerformanceObserver((list) => onEntries(list.getEntries()));
      po.observe({ type, buffered: true, ...extra } as PerformanceObserverInit);
      observers.push(po);
    }

    const nav = performance.getEntriesByType('navigation')[0] as
      PerformanceNavigationTiming | undefined;
    if (nav) {
      values.TTFB = Math.max(0, nav.responseStart);
      landing = new URL(nav.name).pathname;
    } else {
      unsupported.TTFB = true;
    }

    observe('paint', 'FCP', (entries) => {
      const fcp = entries.find((e) => e.name === 'first-contentful-paint');
      if (fcp) values.FCP = fcp.startTime;
    });

    observe('largest-contentful-paint', 'LCP', (entries) => {
      const last = entries[entries.length - 1];
      if (last) values.LCP = last.startTime;
    });

    let cls = 0;
    observe('layout-shift', 'CLS', (entries) => {
      for (const e of entries as (PerformanceEntry & {
        value: number;
        hadRecentInput: boolean;
      })[]) {
        if (!e.hadRecentInput) cls += e.value;
      }
      values.CLS = cls;
    });
    if (!unsupported.CLS) values.CLS ??= 0;

    observe(
      'event',
      'INP',
      (entries) => {
        for (const e of entries as (PerformanceEntry & { interactionId?: number })[]) {
          if (e.interactionId && e.duration > (values.INP ?? 0)) values.INP = e.duration;
        }
      },
      { durationThreshold: 16 }
    );

    return () => observers.forEach((o) => o.disconnect());
  });
</script>

<div class="vitals" data-testid="web-vitals">
  <dl>
    {#each METRICS as m (m.key)}
      {@const v = values[m.key]}
      <div class="metric">
        <dt>
          <span class="key mono">{m.key}</span>
          <span class="name">{m.name}</span>
        </dt>
        <dd class="mono" data-metric={m.key}>
          {#if v !== undefined}
            {@const r = rating(m, v)}
            <span class="value">{format(m, v)}</span>
            <span class="rating" data-rating={r}>{r}</span>
          {:else if unsupported[m.key]}
            <span class="pending">not available in this browser</span>
          {:else if m.key === 'INP' && mounted}
            <span class="pending">click or tap anywhere to measure</span>
          {:else}
            <span class="pending">measuring…</span>
          {/if}
        </dd>
      </div>
    {/each}
  </dl>
  {#if landing}
    <p class="note">
      Measured for your first page load in this tab, <span class="mono">{landing}</span>. Later
      pages load client-side and don't have their own paint timings.
    </p>
  {/if}
</div>

<style>
  dl {
    margin: 0;
  }
  .metric {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 16px;
    padding-block: 10px;
    border-bottom: 1px solid var(--line);
  }
  .metric:first-child {
    padding-top: 0;
  }
  dt {
    display: flex;
    gap: 12px;
    align-items: baseline;
    min-width: 0;
  }
  .key {
    font-size: 13px;
    font-weight: 500;
    min-width: 3.5em;
  }
  .name {
    color: var(--muted);
    font-size: 15px;
  }
  dd {
    margin: 0;
    font-size: 13px;
    display: flex;
    gap: 12px;
    align-items: baseline;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .rating {
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .rating::before {
    content: '●';
    margin-right: 6px;
  }
  .rating[data-rating='good'] {
    color: var(--good);
  }
  .rating[data-rating='needs improvement'] {
    color: var(--warn);
  }
  .rating[data-rating='poor'] {
    color: var(--bad);
  }
  .pending {
    color: var(--muted);
  }
  .note {
    margin: 12px 0 0;
    font-size: 13.5px;
    color: var(--muted);
  }
  .vitals {
    --good: #18794e;
    --warn: #a35200;
    --bad: #c62a2f;
  }
  :global(:root[data-theme='dark']) .vitals {
    --good: #4cc38a;
    --warn: #f1a10d;
    --bad: #ff6369;
  }
  @media (prefers-color-scheme: dark) {
    :global(:root:not([data-theme='light'])) .vitals {
      --good: #4cc38a;
      --warn: #f1a10d;
      --bad: #ff6369;
    }
  }
  @media (max-width: 520px) {
    .metric {
      grid-template-columns: 1fr;
      gap: 2px;
    }
    .name {
      font-size: 14px;
    }
  }
</style>
