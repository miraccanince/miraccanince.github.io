import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// After each build, adds a build version to diagram links in the generated HTML,
// so browsers fetch updated diagrams instead of showing cached copies.
export function versionDiagrams() {
  return {
    name: 'version-diagrams',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const version = Date.now().toString(36);
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        for (const file of files) {
          const path = join(root, file);
          const html = await readFile(path, 'utf8');
          await writeFile(path, html.replace(/src="(\/diagrams\/[^"?]+)"/g, `src="$1?v=${version}"`));
        }
      },
    },
  };
}
