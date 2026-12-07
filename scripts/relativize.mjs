// Makes built asset URLs relative so dist/ opens from any folder or host path (also via file://).
import fs from 'node:fs';
import path from 'node:path';
const dist = path.resolve(process.cwd(), 'dist');
function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(html|css|js)$/.test(f.name)) {
      const depth = path.relative(dist, path.dirname(p)).split(path.sep).filter(Boolean).length;
      const pre = depth ? '../'.repeat(depth) : './';
      const s = fs.readFileSync(p, 'utf8');
      const n = s.replace(/(["'(,\s])\/(_astro\/)/g, `$1${pre}$2`);
      if (n !== s) fs.writeFileSync(p, n);
    }
  }
}
if (fs.existsSync(dist)) walk(dist);
