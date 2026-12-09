const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');

const BASE_URL = 'http://127.0.0.1:3000';
const SERVER_PORT = 3000;
const READY_LINE = 'Server running at http://127.0.0.1:3000/\n';
const PRESERVED_BODY = 'Hello, World!\n';
const PRESERVED_LENGTH = '14';
const NEW_BODY = 'Good evening';
const NEW_LENGTH = '12';
const NEW_CONTENT_TYPE = 'text/plain';
const SERVER_PATH = path.join(__dirname,'..','server.js');
const PRECONDITION_MESSAGE = 'precondition: port 3000 is already in use';
const READY_BUDGET_MS = 10000;
const READY_INTERVAL_MS = 50;
const REQUEST_TIMEOUT_MS = 2000;

// Every expected value is declared here instead of being imported from server.js, because a suite
// that took its expectations from the code under test could not detect a change to that code.

let child;
let stdout = '';
let stderr = '';

const sleep = (ms)=>new Promise((resolve)=>setTimeout(resolve,ms));

const request = (target,init = {})=>fetch(BASE_URL + target,{ ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

const rawRequest = (payload)=>new Promise((resolve,reject)=>{
  const socket = net.connect(SERVER_PORT,'127.0.0.1',()=>socket.write(payload));
  let received = '';
  socket.setEncoding('utf8');
  socket.setTimeout(REQUEST_TIMEOUT_MS,()=>socket.destroy(new Error(`raw request exceeded ${REQUEST_TIMEOUT_MS} ms`)));
  socket.on('data',(chunk)=>{ received += chunk; });
  socket.on('end',()=>resolve(received));
  socket.on('error',reject);
});

// server.js exports nothing and binds port 3000 while loading, so the suite observes the process
// from outside instead of requiring it.
before(async ()=>{
  child = spawn(process.execPath,[SERVER_PATH],{ stdio: ['ignore','pipe','pipe'] });
  child.stdout.setEncoding('utf8');
  child.stderr.setEncoding('utf8');
  child.stdout.on('data',(chunk)=>{ stdout += chunk; });
  child.stderr.on('data',(chunk)=>{ stderr += chunk; });

  const deadline = Date.now() + READY_BUDGET_MS;
  while (Date.now() < deadline) {
    // A dead child's stderr can still be flushing, so let the pipe drain before it is read.
    if (child.exitCode !== null) await sleep(READY_INTERVAL_MS);
    if (stderr.includes('EADDRINUSE')) assert.fail(PRECONDITION_MESSAGE);
    if (child.exitCode !== null) assert.fail(`the server exited with code ${child.exitCode} before becoming ready: ${stderr}`);
    if (stdout.includes('Server running')) {
      const answering = await request('/').then(()=>true,()=>false);
      if (answering) return;
    }
    await sleep(READY_INTERVAL_MS);
  }
  assert.fail(`the server did not answer ${BASE_URL} within ${READY_BUDGET_MS} ms`);
},{ timeout: READY_BUDGET_MS + 5000 });

after(async ()=>{
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  await new Promise((resolve)=>{
    child.on('exit',resolve);
    child.kill();
  });
});

test('GET /good-evening returns 200 with the 12-byte plain-text body', async ()=>{
  const response = await request('/good-evening');
  assert.strictEqual(response.status,200);
  assert.strictEqual(response.headers.get('content-type'),NEW_CONTENT_TYPE);
  assert.strictEqual(response.headers.get('content-length'),NEW_LENGTH);
  assert.strictEqual(await response.text(),NEW_BODY);
});

test('GET /hello-world still returns the preserved 14-byte greeting', async ()=>{
  const response = await request('/hello-world');
  assert.strictEqual(response.status,200);
  assert.strictEqual(response.headers.get('content-type'),null);
  assert.strictEqual(response.headers.get('content-length'),PRESERVED_LENGTH);
  assert.strictEqual(await response.text(),PRESERVED_BODY);
});

test('every other request target keeps the preserved response', async ()=>{
  const targets = [
    ['/',{}],
    ['/a/b?x=1',{}],
    ['/good-evening/',{}],
    ['/good-evening?x=1',{}],
    ['/hello-world',{ method: 'POST' }],
  ];

  for (const [target,init] of targets) {
    const response = await request(target,init);
    assert.strictEqual(response.status,200,target);
    assert.strictEqual(response.headers.get('content-type'),null,target);
    assert.strictEqual(response.headers.get('content-length'),PRESERVED_LENGTH,target);
    assert.strictEqual(await response.text(),PRESERVED_BODY,target);
  }

  const head = await request('/hello-world',{ method: 'HEAD' });
  assert.strictEqual(head.status,200,'HEAD /hello-world');
  assert.strictEqual(head.headers.get('content-length'),null,'HEAD /hello-world');
  assert.strictEqual(await head.text(),'','HEAD /hello-world');

  // Runtime-drift guard: `Connection: close`, the absent Content-Length and the status-line
  // version over HTTP/1.0 are Node's framing decisions, so a failure here is triaged as a runtime
  // upgrade rather than as a fault of the /good-evening branch.
  const raw = await rawRequest('GET /hello-world HTTP/1.0\r\nHost: 127.0.0.1\r\n\r\n');
  assert.match(raw,/^HTTP\/1\.[01] 200/);
  assert.match(raw,/\r\nConnection: close\r\n/i);
  assert.doesNotMatch(raw,/\r\nContent-Length:/i);
  assert.ok(raw.endsWith(PRESERVED_BODY),`expected the preserved body at the end of ${JSON.stringify(raw)}`);
});

test('the server starts with one banner and no stderr output', ()=>{
  assert.strictEqual(stdout,READY_LINE);
  assert.strictEqual(stderr,'');
  assert.strictEqual(child.exitCode,null);
});
