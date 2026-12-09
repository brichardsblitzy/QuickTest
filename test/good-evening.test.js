const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');

const SERVER_HOST = '127.0.0.1';
const SERVER_PORT = 3000;
const BASE_URL = `http://${SERVER_HOST}:${SERVER_PORT}`;
const READY_LINE = `Server running at ${BASE_URL}/\n`;
const PRESERVED_PATH = '/hello-world';
const NEW_PATH = '/good-evening';
const PRESERVED_BODY = 'Hello, World!\n';
const PRESERVED_LENGTH = '14';
const NEW_BODY = 'Good evening';
const NEW_LENGTH = '12';
const NEW_CONTENT_TYPE = 'text/plain';
const SERVER_PATH = path.join(__dirname,'..','server.js');
const PRECONDITION_MESSAGE = `precondition: port ${SERVER_PORT} is already in use`;
const READY_BUDGET_MS = 10000;
const READY_INTERVAL_MS = 50;
const DRAIN_BUDGET_MS = 500;
const REQUEST_TIMEOUT_MS = 2000;

// Every expected value is declared here instead of being imported from server.js, because a suite
// that took its expectations from the code under test could not detect a change to that code.

let child;
let stdout = '';
let stderr = '';

const sleep = (ms)=>new Promise((resolve)=>setTimeout(resolve,ms));

const request = (target,init = {})=>fetch(BASE_URL + target,{ ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

const rawRequest = (payload)=>new Promise((resolve,reject)=>{
  const socket = net.connect(SERVER_PORT,SERVER_HOST,()=>socket.write(payload));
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

  // A dead child's exit code can be observable while its piped stdio is still delivering the last
  // chunks, so the dead-child branch waits for the child's 'close' event, which fires only once
  // every stdio stream has closed. The wait is bounded so a pipe that never closes cannot hang the
  // hook, and the bound stays inside the hook's timeout above the readiness budget.
  const closed = new Promise((resolve)=>child.on('close',resolve));
  const drainStdio = ()=>Promise.race([closed,sleep(DRAIN_BUDGET_MS)]);

  const deadline = Date.now() + READY_BUDGET_MS;
  let bannerSeen = false;
  let probeAnswered = false;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      await drainStdio();
      if (stderr.includes('EADDRINUSE')) assert.fail(PRECONDITION_MESSAGE);
      assert.fail(`the server exited with code ${child.exitCode} before becoming ready: ${stderr}`);
    }
    bannerSeen = stdout.includes(READY_LINE);
    probeAnswered = await request('/').then(()=>true,()=>false);
    if (bannerSeen && probeAnswered) return;
    await sleep(READY_INTERVAL_MS);
  }
  assert.fail(`the server did not become ready within ${READY_BUDGET_MS} ms: start-up banner ${bannerSeen ? 'printed' : 'not printed'} on stdout, readiness probe of ${BASE_URL} ${probeAnswered ? 'answered' : 'did not answer'}`);
},{ timeout: READY_BUDGET_MS + 5000 });

after(async ()=>{
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  await new Promise((resolve)=>{
    child.on('exit',resolve);
    child.kill();
  });
});

test('GET /good-evening returns 200 with the 12-byte plain-text body', async ()=>{
  const response = await request(NEW_PATH);
  assert.strictEqual(response.status,200);
  assert.strictEqual(response.headers.get('content-type'),NEW_CONTENT_TYPE);
  assert.strictEqual(response.headers.get('content-length'),NEW_LENGTH);
  assert.strictEqual(await response.text(),NEW_BODY);

  // The branch matches the request target only, so every method on the new path receives the same
  // 12-byte plain-text answer; a method test added to the branch would fail here.
  const posted = await request(NEW_PATH,{ method: 'POST' });
  assert.strictEqual(posted.status,200,'POST /good-evening');
  assert.strictEqual(posted.headers.get('content-type'),NEW_CONTENT_TYPE,'POST /good-evening');
  assert.strictEqual(posted.headers.get('content-length'),NEW_LENGTH,'POST /good-evening');
  assert.strictEqual(await posted.text(),NEW_BODY,'POST /good-evening');
});

test('GET /hello-world still returns the preserved 14-byte greeting', async ()=>{
  const response = await request(PRESERVED_PATH);
  assert.strictEqual(response.status,200);
  assert.strictEqual(response.headers.get('content-type'),null);
  assert.strictEqual(response.headers.get('content-length'),PRESERVED_LENGTH);
  assert.strictEqual(await response.text(),PRESERVED_BODY);
});

test('every other request target keeps the preserved response', async ()=>{
  const targets = [
    ['/',{}],
    ['/a/b?x=1',{}],
    [`${NEW_PATH}/`,{}],
    [`${NEW_PATH}?x=1`,{}],
    [PRESERVED_PATH,{ method: 'POST' }],
  ];

  for (const [target,init] of targets) {
    const response = await request(target,init);
    assert.strictEqual(response.status,200,target);
    assert.strictEqual(response.headers.get('content-type'),null,target);
    assert.strictEqual(response.headers.get('content-length'),PRESERVED_LENGTH,target);
    assert.strictEqual(await response.text(),PRESERVED_BODY,target);
  }

  const head = await request(PRESERVED_PATH,{ method: 'HEAD' });
  assert.strictEqual(head.status,200,'HEAD /hello-world');
  assert.strictEqual(head.headers.get('content-length'),null,'HEAD /hello-world');
  assert.strictEqual(await head.text(),'','HEAD /hello-world');

  // Runtime-drift guard: `Connection: close`, the absent Content-Length and the status-line
  // version over HTTP/1.0 are Node's framing decisions, so a failure here is triaged as a runtime
  // upgrade rather than as a fault of the /good-evening branch.
  const raw = await rawRequest(`GET ${PRESERVED_PATH} HTTP/1.0\r\nHost: ${SERVER_HOST}\r\n\r\n`);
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
