import { expect, test } from 'vitest';
import { format } from './index.js';

test('separates a Japanese heading from the following paragraph', async () => {
  expect(await format('# 見出し\n本文\n')).toBe('# 見出し\n\n本文\n');
});

test('normalizes spacing without changing translation metadata or MDX', async () => {
  const prefix = `---
title: 確認
originalTitle: Test
originalUrl: https://example.org/
---

<Note>例</Note>`;
  const result = await format(`${prefix}\n\n\n\n確認\n`);
  expect(result).toBe(`${prefix}\n\n確認\n`);
  expect(await format(result)).toBe(result);
});
