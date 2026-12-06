export type Talk = {
  /** Anchor on the talks page */
  id: string;
  title: string;
  venue: string;
  kind: 'Conference' | 'Meetup' | 'Lightning talk';
  /** YYYY-MM */
  date: string;
  description: string;
  slides?: string;
  video?: string;
  event?: string;
  post?: string;
};

/** Newest first. */
export const talks: Talk[] = [
  {
    id: 'tracing-the-slowdown',
    title: 'Tracing the Slowdown: OpenTelemetry in SvelteKit made easy',
    venue: 'Svelte Summit',
    kind: 'Conference',
    date: '2025-05',
    description:
      'The challenges of adding OpenTelemetry tracing to SvelteKit applications, and a proposal to make observability in SvelteKit simpler, presented in front of the Svelte team. I\'m proud to say my talk was convincing enough for the Svelte team to add native OTel support to SvelteKit.',
    slides: 'https://github.com/Lms24/25-04-tracing-the-slowdown',
    event: 'https://sveltesummit.com/2025/spring',
    video: 'https://www.youtube.com/watch?v=hFVmFAyB_YA',
    post: 'https://svelte.dev/blog/sveltekit-integrated-observability#Acknowledgements'
  },
  {
    id: 'astro-for-svelte-developers',
    title: 'Astro for Svelte Developers',
    venue: 'Svienna',
    kind: 'Meetup',
    date: '2024-12',
    description:
      'When to pick Astro or SvelteKit for your next project. And, which bakery makes the best croissant in Vienna. Unfortunately, the recording was lost.',
    event: 'https://austria.sveltesociety.dev/meetups/2024-12-Svienna-Svelte-Society-Vienna'
  },
  {
    id: 'mutation-testing',
    title: 'Mutation Testing: Testing your Tests',
    venue: 'ViennaJS',
    kind: 'Meetup',
    date: '2024-10',
    description:
      'What mutation testing is, how to use it in JavaScript, and what I learned using it on the Sentry JS SDK codebase.',
    slides: 'https://github.com/Lms24/24-10-viennajs-mutation-testing',
    video: 'https://www.youtube.com/watch?v=Jx57AVzkZJU',
    post: 'https://blog.sentry.io/mutation-testing-js-sdks/'
  },
  {
    id: 'spotlight-3rd-party-widgets',
    title: 'Shining a Spotlight on 3rd Party Widgets',
    venue: 'React Amsterdam',
    kind: 'Meetup',
    date: '2024-02',
    description:
      "How we used the Shadow DOM API to isolate Spotlight's overlay from the host page.",
    event: 'https://guild.host/events/react-amsterdam-february-ratkci'
  },
  {
    id: 'sveltekit-sdk',
    title: 'Building an Application Monitoring SDK for SvelteKit',
    venue: 'Svienna',
    kind: 'Meetup',
    date: '2024-01',
    description:
      "How I built Sentry's SvelteKit SDK: the specific challenges, and a lot of detail on how SvelteKit works internally.",
    slides: 'https://github.com/Lms24/svienna-sveltekit-sdk-bts',
    video: 'https://www.youtube.com/watch?v=N8Hs-LVL_f8',
    event: 'https://svienna-sveltekit-sdk-bts.vercel.app/'
  },
  {
    id: 'know-your-components',
    title: 'Know your Components',
    venue: 'VueConf US',
    kind: 'Lightning talk',
    date: '2022-06',
    description:
      'How looking at the lifecycle of Vue components helps find and fix performance issues.',
    video: 'https://www.vuemastery.com/conferences/vueconf-us-2022/know-your-components/'
  }
];
