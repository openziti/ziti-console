// Fails the build when the console package is missing the library's runtime
// assets, which an empty asset copy does not do on its own.

import { existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const APP_DIST = 'dist/app-ziti-console';

// Specific files that must be present and non-empty.
const requiredFiles = [
  'assets/fonts/icomoon.woff2',
  'assets/fonts/icomoon.ttf',
  'assets/fonts/OpenSans-Regular.woff2',
  'assets/fonts/RussoOne-Regular.woff2',
];

// Asset folders that must exist and hold at least one file.
const requiredNonEmptyDirs = [
  'assets/fonts',
  'assets/icons',
  'assets/images',
  'assets/svgs',
  'assets/styles',
];

const errors = [];

if (!existsSync(APP_DIST)) {
  console.error(`Build asset check FAILED: ${APP_DIST} does not exist.`);
  console.error('Run `npm run build` before this check.');
  process.exit(1);
}

for (const rel of requiredFiles) {
  const full = join(APP_DIST, rel);
  if (!existsSync(full)) {
    errors.push(`missing file:   ${rel}`);
  } else if (statSync(full).size === 0) {
    errors.push(`empty file:     ${rel}`);
  }
}

for (const rel of requiredNonEmptyDirs) {
  const full = join(APP_DIST, rel);
  if (!existsSync(full)) {
    errors.push(`missing folder: ${rel}`);
  } else if (readdirSync(full).length === 0) {
    errors.push(`empty folder:   ${rel}`);
  }
}

if (errors.length > 0) {
  console.error('Build asset check FAILED:');
  for (const e of errors) console.error('  - ' + e);
  console.error(
    `\nThe console build in ${APP_DIST} is missing runtime assets.\n` +
    'Check the "assets" globs in angular.json: they should copy from the\n' +
    'built library (dist/ziti-console-lib/assets), not an empty path.'
  );
  process.exit(1);
}

console.log('Build asset check passed: all required console assets are present.');
