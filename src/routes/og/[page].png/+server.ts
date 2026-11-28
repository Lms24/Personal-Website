import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { error } from '@sveltejs/kit';
import satori from 'satori';
import { OG_PAGES } from '#lib/data/site.ts';
import type { EntryGenerator, RequestHandler } from './$types';

/*
 * Social preview images (og:image), one per top-level page, rendered at build
 * time with Satori (layout -> SVG) and resvg (SVG -> PNG). Nothing of this runs
 * at request time: every image is prerendered into a static file.
 */

export const prerender = true;

export const entries: EntryGenerator = () => OG_PAGES.map((p) => ({ page: p.og }));

const WIDTH = 1200;
const HEIGHT = 630;

const C = { bg: '#fbfbfa', fg: '#16181c', muted: '#636874', line: '#e3e4e6', accent: '#1f4fd1' };

// Runs during the build, from the project root.
const fontFile = (pkg: string, file: string) =>
  readFile(resolve('node_modules/@fontsource', pkg, 'files', file));

const assets = Promise.all([
  fontFile('ibm-plex-sans', 'ibm-plex-sans-latin-400-normal.woff'),
  fontFile('ibm-plex-sans', 'ibm-plex-sans-latin-600-normal.woff'),
  fontFile('ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff'),
  readFile(resolve('src/lib/assets/ls.jpg'))
]);

type Node = { type: string; props: Record<string, unknown> };

/** Tiny hyperscript helper, so we don't need JSX/React for Satori. */
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children } };
}

export const GET: RequestHandler = async ({ params }) => {
  const meta = OG_PAGES.find((p) => p.og === params.page);
  if (!meta) error(404, 'Not found');

  const [sans400, sans600, mono500, portrait] = await assets;
  const host = 'stracke.tech' + (meta.path === '/' ? '' : meta.path);

  const mono = { fontFamily: 'Plex Mono', fontSize: 22, letterSpacing: '0.06em', color: C.muted };

  const tree = h(
    'div',
    {
      // Inset with absolute offsets rather than padding: Satori sizes a padded
      // root wider than the canvas.
      position: 'absolute',
      top: 0,
      left: 0,
      width: WIDTH,
      height: HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      paddingTop: 64,
      paddingBottom: 64,
      paddingLeft: 72,
      paddingRight: 72,
      boxSizing: 'border-box',
      background: C.bg,
      color: C.fg,
      fontFamily: 'Plex Sans'
    },
    // Header: identity left, URL right, hairline below (like the site header)
    h(
      'div',
      {
        display: 'flex',
        justifyContent: 'space-between',
        paddingBottom: 28,
        borderBottom: `2px solid ${C.line}`
      },
      h('div', { ...mono, color: C.fg }, 'lukas stracke'),
      h('div', mono, host)
    ),
    h(
      'div',
      { display: 'flex', flex: 1, alignItems: 'center', gap: 64 },
      h(
        'div',
        { display: 'flex', flexDirection: 'column', flex: 1, gap: 24 },
        h(
          'div',
          { fontSize: 80, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.05 },
          meta.title
        ),
        h('div', { fontSize: 30, lineHeight: 1.45, color: C.muted }, meta.description)
      ),
      {
        type: 'img',
        props: {
          src: `data:image/jpeg;base64,${portrait.toString('base64')}`,
          width: 240,
          height: 240,
          style: { borderRadius: 6, flexShrink: 0 }
        }
      }
    ),
    h(
      'div',
      {
        ...mono,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        textTransform: 'uppercase',
        fontSize: 20
      },
      h('div', { width: 10, height: 10, borderRadius: 5, background: C.accent }),
      'SDKs · Observability · Testing'
    )
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: [
      { name: 'Plex Sans', data: sans400, weight: 400, style: 'normal' },
      { name: 'Plex Sans', data: sans600, weight: 600, style: 'normal' },
      { name: 'Plex Mono', data: mono500, weight: 500, style: 'normal' }
    ]
  });

  const png = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();

  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' }
  });
};
