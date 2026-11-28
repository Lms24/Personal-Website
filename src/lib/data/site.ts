/** Canonical origin of the production site (apex redirects here). */
export const SITE_URL = 'https://www.stracke.tech';

export const SITE_NAME = 'Lukas Stracke';

export const REPO_URL = 'https://github.com/Lms24/Personal-Website';

export type PageMeta = {
  /** Path of the page, also used for the canonical URL */
  path: string;
  /** Short title; the site name is appended in <title> (except on the home page) */
  title: string;
  description: string;
  /** Name of the generated social image at /og/<og>.png */
  og: string;
};

/**
 * Metadata of the top-level pages. Used for <head> tags, the generated social
 * images and the sitemap, so everything stays in sync.
 */
export const PAGES = {
  home: {
    path: '/',
    title: 'Lukas Stracke',
    description:
      'Software engineer at Sentry, maintaining the JavaScript SDKs. SDKs and libraries, observability and testing.',
    og: 'home'
  },
  work: {
    path: '/work',
    title: 'Work',
    description:
      "Things I've built or maintain: Sentry's JavaScript SDKs, Hausnummer, Henri, Clifty and the Java Test Suite Reduction framework.",
    og: 'work'
  },
  talks: {
    path: '/talks',
    title: 'Talks',
    description:
      'Talks about Svelte, observability and testing, at Svelte Summit, VueConf US and meetups. With slides and recordings.',
    og: 'talks'
  },
  colophon: {
    path: '/colophon',
    title: 'Colophon',
    description:
      'How this site is built, how Sentry monitors it, and the Web Vitals of your own visit, measured live.',
    og: 'colophon'
  },
  imprint: {
    path: '/imprint',
    title: 'Imprint',
    description: 'Imprint of stracke.tech.',
    og: 'home'
  }
} satisfies Record<string, PageMeta>;

/** Pages that get their own social image. */
export const OG_PAGES = [PAGES.home, PAGES.work, PAGES.talks, PAGES.colophon];
