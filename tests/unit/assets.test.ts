import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { describe, expect, it } from 'vitest';

const REMOTE = 'raw.githubusercontent.com';
const TEXT = new Set(['.astro', '.ts', '.js', '.mjs', '.scss', '.css', '.html', '.json', '.svg', '.xml', '.txt']);

function textFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return textFiles(path);
    return TEXT.has(extname(path)) ? [path] : [];
  });
}

function filesWithRemoteAssets(dir: string): string[] {
  return textFiles(dir).filter((file) => readFileSync(file, 'utf8').includes(REMOTE));
}

describe('assets are served from this repository', () => {
  it(`has no ${REMOTE} URL in src/`, () => {
    expect(filesWithRemoteAssets('src')).toEqual([]);
  });

  it(`has no ${REMOTE} URL in dist/ (when built)`, () => {
    // `npm run test:e2e` always builds first and repeats this check on dist/.
    if (!existsSync('dist')) return;
    expect(filesWithRemoteAssets('dist')).toEqual([]);
  });
});
