import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { PageServerLoad } from './$types';

export const prerender = true;

/** Versions actually installed at build time, not the ranges in package.json. */
const STACK = [
  { name: 'SvelteKit', pkg: '@sveltejs/kit', href: 'https://svelte.dev/docs/kit' },
  { name: 'Svelte', pkg: 'svelte', href: 'https://svelte.dev' },
  { name: 'Vite', pkg: 'vite', href: 'https://vite.dev' },
  { name: 'Tailwind CSS', pkg: 'tailwindcss', href: 'https://tailwindcss.com' },
  { name: 'mdsvex', pkg: 'mdsvex', href: 'https://mdsvex.pngwn.io' },
  {
    name: 'Sentry SDK',
    pkg: '@sentry/sveltekit',
    href: 'https://docs.sentry.io/platforms/javascript/guides/sveltekit/'
  },
  { name: 'Satori', pkg: 'satori', href: 'https://github.com/vercel/satori' },
  { name: 'Playwright', pkg: '@playwright/test', href: 'https://playwright.dev' }
];

function installedVersion(pkg: string): string {
  try {
    const json = readFileSync(resolve('node_modules', pkg, 'package.json'), 'utf8');
    return JSON.parse(json).version;
  } catch {
    return 'unknown';
  }
}

function commitSha(): string | undefined {
  // Set by Vercel during builds; fall back to git for local builds.
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA;
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return undefined;
  }
}

export const load: PageServerLoad = () => {
  return {
    stack: STACK.map((s) => ({ ...s, version: installedVersion(s.pkg) })),
    build: {
      sha: commitSha(),
      date: new Date().toISOString(),
      node: process.version
    }
  };
};
