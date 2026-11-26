// Regenerates public/og-image.png from site constants. Run: npm run og-image
import {writeFile} from 'node:fs/promises';
import {createElement as h} from 'react';
import {ImageResponse} from 'next/og.js';
import {authorName, authorOccupation, siteDescription} from '../src/lib/consts.ts';

const host = (process.env.NEXT_PUBLIC_FRONTEND_HOST ?? 'https://korniushov.com').replace(/^https?:\/\//, '');
const output = new URL('../public/og-image.png', import.meta.url);

const image = h(
  'div',
  {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '80px',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1f2937 100%)',
      color: '#fafafa',
    },
  },
  h('div', {style: {display: 'flex', fontSize: 32, color: '#a1a1aa'}}, host),
  h(
    'div',
    {style: {display: 'flex', flexDirection: 'column'}},
    h('div', {style: {display: 'flex', fontSize: 80, fontWeight: 700, lineHeight: 1.1}}, authorName),
    h('div', {style: {display: 'flex', fontSize: 40, marginTop: 20, color: '#60a5fa'}}, authorOccupation),
    h('div', {style: {display: 'flex', fontSize: 28, marginTop: 32, color: '#d4d4d8', lineHeight: 1.4}}, siteDescription),
  ),
);

const response = new ImageResponse(image, {width: 1200, height: 630});
await writeFile(output, Buffer.from(await response.arrayBuffer()));
console.log(`Wrote ${output.pathname}`);
