import { spawnSync, spawn } from 'node:child_process';
import { mkdirSync, copyFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const out = resolve(root, '.offline-site');
const esbuildPath = process.env.ESBUILD ?? 'esbuild/lib/main.js';
const { build } = await import(esbuildPath);

mkdirSync(resolve(out, 'fonts'), { recursive: true });
for (const f of readdirSync(resolve(root, 'public/fonts'))) if (f.endsWith('.ttf') || f.endsWith('.woff')) copyFileSync(resolve(root, 'public/fonts', f), resolve(out, 'fonts', f));
const clockStart = process.env.OFFLINE_CLOCK_START ?? '2026-11-18T00:00:00.000Z'; // پیش‌فرض: لحظه‌ی ثابت برای تست قطعی
writeFileSync(resolve(out, 'entry-app.tsx'), `import App from '@/pages/_app';
import Home from '@/pages/index';
export default function Root({ pageProps }: { pageProps: any }) { return <App Component={Home} pageProps={pageProps} router={null as any} />; }
`);
writeFileSync(resolve(out, 'entry-client.tsx'), `import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import Root from './entry-app';
hydrateRoot(document.getElementById('__next')!, <StrictMode><Root pageProps={(window as any).__PROPS__} /></StrictMode>);
`);
writeFileSync(resolve(out, 'entry-server.tsx'), `import { renderToString } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { getServerSideProps } from '@/pages/index';
import Root from './entry-app';
(async () => {
  const { props } = (await getServerSideProps({} as any)) as { props: Record<string, unknown> };
  const html = renderToString(<Root pageProps={props} />);
  writeFileSync(${JSON.stringify(resolve(out, 'index.html'))}, '<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Technolife Homepage | offline</title><link rel="stylesheet" href="/entry-client.css"></head><body><div id="__next">' + html + '</div><script>window.__PROPS__=' + JSON.stringify(props) + '</script><script src="/entry-client.js"></script></body></html>');
  console.log('SSR ok, serverNow =', new Date(props.serverNow as number).toISOString());
})();
`);
const common = {
  bundle: true, jsx: 'automatic', logLevel: 'warning', external: ['/fonts/*'],
  alias: { '@': resolve(root, 'src'), 'next/head': resolve(root, 'tools/offline-verify/next-head-stub.tsx') },
  loader: { '.module.css': 'local-css', '.css': 'css' },
  nodePaths: (process.env.NODE_PATH ?? '').split(':').filter(Boolean),
  define: { 'process.env.NEXT_PUBLIC_CLOCK_START': JSON.stringify(clockStart), 'process.env.NODE_ENV': '"production"' },
};
await build({ ...common, entryPoints: [resolve(out, 'entry-client.tsx')], outfile: resolve(out, 'entry-client.js'), platform: 'browser' });
await build({ ...common, entryPoints: [resolve(out, 'entry-server.tsx')], outfile: resolve(out, 'entry-server.cjs'), platform: 'node', format: 'cjs', external: ['/fonts/*', 'react', 'react-dom'] });
const r = spawnSync('node', [resolve(out, 'entry-server.cjs')], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status ?? 1);
if (process.env.OFFLINE_BUILD_ONLY) process.exit(0);

const server = spawn('python3', ['-m', 'http.server', '3100'], { cwd: out, stdio: 'ignore' });
await new Promise((r2) => setTimeout(r2, 1200));
const c = spawnSync('node', [resolve(root, 'tools/offline-verify/browser-checks.cjs')], { stdio: 'inherit', env: { ...process.env, PW: process.env.PW ?? 'playwright' } });
server.kill();
process.exit(c.status ?? 0);
