import { build } from 'esbuild';
import { statSync } from 'node:fs';
await build({
  entryPoints: ['entry.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['chrome110', 'safari16', 'firefox115'],
  outfile: 'dist/univer.js',
  legalComments: 'linked',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff': 'dataurl', '.woff2': 'dataurl', '.ttf': 'dataurl', '.svg': 'dataurl', '.png': 'dataurl' },
  logLevel: 'info',
});
for (const f of ['dist/univer.js', 'dist/univer.css']) console.log(f, (statSync(f).size / 1048576).toFixed(2), 'MB');
