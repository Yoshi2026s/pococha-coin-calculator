import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDevServer } from '../dev-server.mjs';

test('確認サーバーが index.html を返し、リポジトリ外と隠しファイルは返さない', async (t) => {
  const server = createDevServer().listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise((done) => server.once('listening', done));
  const base = `http://127.0.0.1:${server.address().port}`;

  const top = await fetch(`${base}/`);
  assert.equal(top.status, 200);
  assert.match(top.headers.get('content-type'), /text\/html/);
  assert.match(await top.text(), /pococha-edition/);

  assert.equal((await fetch(`${base}/..%2Fpackage.json`)).status, 404);
  assert.equal((await fetch(`${base}/.git/config`)).status, 404);
  assert.equal((await fetch(`${base}/%E0%A4%A`)).status, 400);
});
