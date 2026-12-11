// index.html の「壊してはいけないもの」（AGENTS.md）を静的に確かめる。ブラウザーでの確認の代わりにはならない。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Script } from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('公式ホスト判定が残っている', () => {
  assert.match(html, /<meta name="pococha-edition" content="pwa">/);
  assert.match(html, /PWA_HOSTS\s*=\s*\[[^\]]*"yoshi2026s\.github\.io"/);
});

test('localStorage の保存キー名が変わっていない', () => {
  for (const key of [
    'pococha-rights-v13:',
    'pococha-login-guard-v1',
    'pococha-coin-calculator-v1',
    'pococha-v15-scenarios',
    'pococha-v15-display',
    'pococha-iphone-preferences-v16',
    'pococha-iphone-compact',
    'pococha-terms-agreed-v1',
  ]) {
    assert.ok(html.includes(key), `保存キー ${key} が見つからない`);
  }
});

test('著作権表示が残っている', () => {
  assert.ok(html.includes('© 2026 Yoshi1012'));
});

test('外部のスクリプト・スタイルシートを読み込まない（オフラインで動く）', () => {
  assert.doesNotMatch(html, /<script[^>]*\bsrc=["']?(https?:)?\/\//i);
  assert.doesNotMatch(html, /<link[^>]*rel=["']?stylesheet[^>]*href=["']?(https?:)?\/\//i);
  assert.doesNotMatch(html, /@import\s+(url\()?["']?(https?:)?\/\//i);
});

test('インラインスクリプトに構文エラーがない', () => {
  const scripts = [...html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
  assert.ok(scripts.length > 0);
  for (const [, attrs = '', body] of scripts) {
    const type = /type=["']?([^"'\s>]+)/i.exec(attrs)?.[1];
    if (type === 'application/json') {
      assert.doesNotThrow(() => JSON.parse(body));
    } else if (!type || /javascript/i.test(type)) {
      assert.doesNotThrow(() => new Script(body));
    }
  }
});

test('画面の版表記とバックアップの appVersion がそろっている', () => {
  const shown = html.match(/v(\d+\.\d+\.\d+) Pro/)?.[1];
  const backup = html.match(/appVersion\s*:\s*['"]([\d.]+)/)?.[1];
  assert.ok(shown, '画面の版表記（vX.Y.Z Pro）が見つからない');
  assert.equal(backup, shown);
});
