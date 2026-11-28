export type Writing = {
  title: string;
  href: string;
  /** YYYY-MM, or YYYY */
  date: string;
  /** Extra context, e.g. for papers */
  meta?: string;
};

/** Newest first. */
export const writing: Writing[] = [
  {
    title: 'Naming is hard, semantics are hard(er): Inside Sentry Conventions',
    date: '2026-11',
    href: 'https://blog.sentry.io/sentry-conventions/'
  },
  {
    title: 'Improving browser tracing step by step',
    date: '2025-10',
    href: 'https://blog.sentry.io/improving-browser-tracing-step-by-step/'
  },
  {
    title: 'SvelteKit observability just got 10x better',
    date: '2025-09',
    href: 'https://blog.sentry.io/sveltekit-observability-just-got-10x-better/'
  },
  {
    title: 'Mutation-testing our JavaScript SDKs',
    date: '2024-08',
    href: 'https://blog.sentry.io/mutation-testing-js-sdks/'
  },
  {
    title: 'Sentry for SvelteKit',
    date: '2023-05',
    href: 'https://blog.sentry.io/sentry-for-sveltekit/'
  },
  {
    title: 'Compiling Angular Libraries Properly in a Multi-Framework SDK Monorepo',
    date: '2022-07',
    href: 'https://blog.sentry.io/compiling-angular-libraries-multi-framework-sdk-monorepo/'
  },
  {
    title: 'Checked Coverage for Test Suite Reduction – Is It Worth the Effort?',
    meta: "Paper · AST '22 · Best Paper Award",
    date: '2022',
    href: 'https://dl.acm.org/doi/abs/10.1145/3524481.3527216'
  }
];
