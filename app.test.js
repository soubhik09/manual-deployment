const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('GET /health ok deta hai', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  const res = await fetch(`http://127.0.0.1:${port}/health`);
  const body = await res.json();
  server.close();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.status, 'ok');
});

test('GET / home page deta hai', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  const res = await fetch(`http://127.0.0.1:${port}/`);
  const body = await res.text();
  server.close();

  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.match(body, /<title>My first CI\/CD project/);
});
