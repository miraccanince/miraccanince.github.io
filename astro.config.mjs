import { defineConfig } from 'astro/config';
import { versionDiagrams } from './src/lib/asset-version.mjs';

export default defineConfig({
  site: 'https://miraccanince.github.io',
  integrations: [versionDiagrams()],
});
