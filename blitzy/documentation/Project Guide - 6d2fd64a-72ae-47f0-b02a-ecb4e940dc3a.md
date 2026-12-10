# 1. Executive Summary

## 1.1 Project Overview

This project adds one request branch to a single-file Node.js HTTP service. `server.js` is the whole application: one `http.createServer` listener that answered every path with a fixed greeting. The change makes a request whose target is exactly `/good-evening` answer `200` with `Content-Type: text/plain` and the 12-byte body `Good evening`, while every existing response stays byte-identical. No framework, dependency, manifest, configuration or middleware was added, so the service still ships as two files and starts with one command.

## 1.2 Completion Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 95% Complete
    "Completed Work (26.5h)" : 26.5
    "Remaining Work (1.5h)" : 1.5
```

| Metric | Hours |
|---|---|
| Total Hours | 28.0 |
| Completed Hours (Baseline: Human with agentic-assist) | 26.5 |
| Remaining Hours | 1.5 |

Completion is **95%** — 26.5 completed hours ÷ 28.0 total hours. Only Agent Action Plan work is counted: the endpoint branch, the test suite, and the evidence proving both. No path-to-production work remains, because the deliverable needs no dependency, build step, configuration or credential to run.

## 1.3 Key Accomplishments

- ✅ `GET /good-evening` answers `200`, `text/plain`, exactly 12 bytes, no trailing newline (`server.js:2`).
- ✅ `POST`, `PUT`, `DELETE` and `PATCH` answer identically — the predicate reads only the request target.
- ✅ `GET /hello-world` stays byte-identical: 14 bytes, trailing newline, no `Content-Type`.
- ✅ `/`, `/a/b?x=1`, `/good-evening/` and `/good-evening?x=1` keep the greeting: routing is strict equality.
- ✅ `HEAD` stays bodyless with no `Content-Length`; HTTP/1.0 stays close-delimited with no `Keep-Alive`.
- ✅ One 41-byte banner on stdout, nothing on stderr; a second instance on a held port exits 1 with `EADDRINUSE`.
- ✅ Four-case suite green: exit 0, `# tests 4`, `# pass 4`, `# fail 0`, over a real spawned process.
- ✅ No dependency, manifest, lockfile, configuration or build step; both files pass `node --check`.

## 1.4 Critical Unresolved Issues

**1 of 30** Agent Action Plan requirements carries an open residual. Nothing blocks release.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| The suite is 93 lines / 5930 bytes against the plan's indicative "roughly 78" (`test/good-evening.test.js`) | Traceability only. The figure is stated as approximate, the pass gate has no size condition and passes on every run, and the extra lines carry harness elements the plan itself mandates | Test-layer maintainer | 1.5h |

## 1.5 Access Issues

No access issues identified. The service reads no credential, environment variable, secret, database or external API, and both the compile check and the test gate complete offline, so no registry or network access is required.

## 1.6 Recommended Next Steps

1. [High] Front the listener with a TLS-terminating proxy and an access policy before any exposure beyond the host; it checks neither transport nor identity.
2. [Medium] Decide whether `HEAD` and HTTP/1.0 responses on `/good-evening` belong to the contract, and assert them if they do.
3. [Medium] Bring the bind-failure and banner-less start-up behaviours under an automated pre-release check.
4. [Low] Realign the suite's length and constant set with the plan — the single remaining item in Section 2.2.
5. [Low] Record the operating constraints: one instance per host, serial test runs, body-validating health probes, and the exact `/good-evening` target unrewritten.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| Endpoint and preservation-contract design | 5.0 | The ten-row response contract: the two changed rows for `/good-evening` and the eight preserved rows, the two boundary decisions (strict equality on the request target, no method test), and the resolution that "identical response pattern" governs the mechanism while the contract governs the values (`server.js:2-3`). |
| `/good-evening` branch implementation | 3.0 | One strict-equality predicate as the first statement of the existing listener, one `res.setHeader('Content-Type','text/plain')` before the response is framed, one returning `res.end('Good evening')`, leaving the import, the `createServer` call shape, `listen(3000, …)` and the banner text unchanged. The file is 4 lines / 264 bytes (`server.js`). |
| Process-level test suite | 7.5 | Four cases, 15 assertions and 12 hoisted contract constants over a spawned server: piped stdio, a readiness gate that requires both the banner and a live probe at 50 ms intervals against a 10-second budget, a bounded drain before an `EADDRINUSE` precondition verdict, a per-request 2-second deadline, a raw-socket HTTP/1.0 probe, and a teardown that kills the child and awaits its exit (`test/good-evening.test.js`). 9.0 hours of total work; 1.5 hours outstanding. |
| Acceptance evidence and runtime verification | 8.0 | Every contract row re-observed against the running service: the new endpoint under `GET`, `POST`, `PUT`, `DELETE` and `PATCH`; the preserved greeting on eight targets; `HEAD` framing; HTTP/1.0 framing on both paths; the single-banner start with empty stderr; bind failure exit 1 with `EADDRINUSE` and no banner; and the occupied-port precondition. |
| Repository scope, dependency and integration analysis | 3.0 | Confirming the delivered file set is the two paths, the dependency inventory is empty (five `node:` builtins plus the global `fetch` and `AbortSignal`), and the single integration point is the one listener. |
| **Total** | **26.5** | |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Suite size and constant-count realignment against the plan (`test/good-evening.test.js`) | 1.5 | Low |
| **Total** | **1.5** | |

This is the whole of the outstanding Agent Action Plan work: the suite is 93 lines against a plan figure stated as "roughly 78", and the same edit would bring the twelve declared constants into line with the seven the plan names. The plan sets no size gate, so nothing about behaviour, the case set or the pass gate changes if this is left as it stands.

## 2.3 Hours Calculation

- Completed hours: 5.0 + 3.0 + 7.5 + 8.0 + 3.0 = **26.5**
- Remaining hours: **1.5**
- Total project hours: 26.5 + 1.5 = **28.0**
- Completion: 26.5 ÷ 28.0 × 100 = 94.6%, reported as **95%**

Requirement-count cross-check: of 30 requirements derived from the plan, 29 are met and 1 is partially met — the same single item the 1.5 remaining hours cover. The hours-weighted figure is the one reported throughout this guide.

# 3. Test Results

Every figure below was observed by running the code on Node v22.23.5 against this branch — nothing is inferred from a test file's contents or from a count of files. The suite has one file, four top-level cases and 15 assertion sites. Run through the documented gate, `node --test --test-concurrency=1`, the four cases report exit 0, `# tests 4`, `# pass 4`, `# fail 0`, `# suites 0`, `# skipped 0`; the single-file form of the same invocation reports identical counts. The rows below split that run by the behaviour each case decides.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| `/good-evening` contract and method handling | `node:test` + global `fetch` | 1 case, three method iterations (GET, POST, PUT) | 1 | 0 | Not measured (no coverage tooling exists in the project) | Any of those methods on the exact target returns 200, `text/plain`, a 12-byte body and `Content-Length: 12` |
| Preserved greeting | `node:test` + global `fetch` | 1 | 1 | 0 | — | `GET /hello-world` returns the unchanged 14-byte body with no `Content-Type` |
| Preservation table, `HEAD` and HTTP/1.0 framing | `node:test` + global `fetch` + a raw `node:net` socket | 1 case, five fetch targets, one `HEAD`, one raw HTTP/1.0 probe | 1 | 0 | — | Every other request target keeps the pre-change response, and the runtime's `HEAD` and HTTP/1.0 framing is unchanged |
| Start-up output | `node:test` reading the spawned child's streams | 1 | 1 | 0 | — | Exactly one banner line on stdout, stderr empty, the child still running while it serves |
| Static compile gate | Node.js parser | 2 (`node --check` on each delivered file) | 2 | 0 | — | Both files parse on Node 22 with no syntax error |
| Occupied-port precondition | `node:test` (TAP), gate re-run with port 3000 already held | 4 | 0 | 4 | — | A port conflict is reported as `precondition: port 3000 is already in use` on every case and exits non-zero, never as a product regression |

**Not Covered**

- **Coverage percentage.** The project has no coverage tooling, no manifest to configure one, and adding either is outside the change's boundaries. Suite adequacy rests on the assertion set — 15 assertions that compare every contract value on the wire against constants the suite declares itself — not on a coverage number.
- **Bind failure.** A second instance started while port 3000 is held exits 1 with `EADDRINUSE` on stderr and no banner; that was verified by hand on this branch, but no test asserts it, by design.
- **Readiness-failure branches.** The paths a run takes when the server never prints its banner, or exits before becoming ready, are exercised only by hand-built stand-ins and are not covered by the committed suite.
- **`HEAD` and HTTP/1.0 on `/good-evening`.** Both are unspecified by the response contract and asserted nowhere. A human should decide whether they belong to it, and assert them if they do.
- **Request bodies.** Bodies are never read; that they are ignored is behaviour of the runtime's request handling rather than an assertion.
- **Malformed protocol input.** A malformed request line is rejected by the runtime with a bare 400 and an oversized header block with a 431. Both are runtime decisions, identical before and after the change, and asserted by no test.
- **Dependency audit and security scan.** There is no manifest and therefore no audit target; the change adds no package, so there is nothing to scan.

# 4. Runtime Validation & UI Verification

Every flow below was driven against the running service on this branch, in a private network namespace so the literal port 3000 belonged to this run alone.

- ✅ **`GET /good-evening`** — `HTTP/1.1 200 OK`, `Content-Type: text/plain`, `Content-Length: 12`, body `Good evening`; `od` dump ends at the final `g`, so there is no trailing newline.
- ✅ **`POST`, `PUT`, `DELETE`, `PATCH` on `/good-evening`** — identical status, header set, length and body to `GET`. The branch reads only the request target, so no method test exists.
- ✅ **`HEAD /good-evening`** — 200 with `Content-Type: text/plain`, no body and no `Content-Length`; the runtime's `HEAD` framing, which the application does not override.
- ✅ **`GET /hello-world` and `POST /hello-world`** — 200, no `Content-Type`, `Content-Length: 14`, body `Hello, World!` plus the trailing newline, byte-identical to the pre-change response.
- ✅ **Preserved fallthrough** — `GET /`, `/a/b?x=1`, `/good-evening/` and `/good-evening?x=1` all return the same 14-byte greeting with no `Content-Type`, confirming strict equality on the request target is the only routing rule.
- ✅ **`HEAD /hello-world`** — 200, no `Content-Type`, no `Content-Length`, empty body.
- ✅ **HTTP/1.0 framing** — `GET /hello-world HTTP/1.0` returns `Connection: close`, no `Content-Length` and no `Keep-Alive`, with the preserved 14-byte body at the end; `GET /good-evening HTTP/1.0` returns `text/plain` with the 12-byte body.
- ✅ **Start-up and shutdown** — one 41-byte banner line on stdout, zero bytes on stderr, the child alive while serving, and the port released when the process is stopped.
- ✅ **Bind failure** — a second instance started while port 3000 was held exited 1, wrote zero bytes to stdout, and carried the unhandled `EADDRINUSE` error on stderr, naming port 3000.
- ✅ **Request-data handling** — a request to `/canary-xyz-123` and one to `/good-evening?token=canary-xyz-123` left stdout at 41 bytes and stderr at 0 bytes, with zero occurrences of the canary in either stream: nothing request-derived is logged.

**Not exercised at runtime**

- **Concurrency under production-shaped load.** The listener is tested with sequential requests and with pipelined requests on one connection; no load or duration test was run, and none is in scope.
- **TLS.** The listener speaks plain HTTP only; an `https://` request fails at the transport handshake with a protocol-version error. Transport security is a deployment concern the service does not address.
- **Any exposure beyond loopback.** The listener binds every interface, but verification ran against loopback inside an isolated namespace. No external client, proxy or second host reached the service.
- **`HEAD` and HTTP/1.0 responses on `/good-evening` as a contract.** They were observed, and they behave consistently with the branch, but the contract does not define them, so nothing asserts them. Their absence from the contract — not their behaviour — is the open item.
- **UI or browser verification.** Not applicable: the service emits `text/plain`, the repository contains no markup, asset, template or static-file handler, and there is no screen, component or interaction to check.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

| Deliverable | Requirement | Verified Status | Evidence |
|---|---|---|---|
| `/good-evening` response contract | 200, `text/plain` with no charset, body `Good evening`, 12 bytes, no trailing newline | ✅ Pass | `server.js:2`; observed wire response and `od` dump |
| Method handling | Every method on the exact target receives the same response; no method test anywhere | ✅ Pass | `server.js:2`; GET/POST/PUT/DELETE/PATCH observed identical, `HEAD` headers-only |
| Route registration | Same listener, same built-in `http` module, no second serving mechanism, no handler module | ✅ Pass | `server.js:1-4`; one `createServer` and one `listen` in the file |
| Routing boundary | Strict equality on the request target; trailing slash and query string keep the preserved response | ✅ Pass | `server.js:2`; `/good-evening/` and `/good-evening?x=1` both return the greeting |
| Preserved greeting | `GET`/`POST /hello-world` byte-identical to the pre-change response, no `Content-Type`, 14 bytes | ✅ Pass | `server.js:3`; byte-identical body observed |
| Preserved fallthrough | `/`, `/a/b?x=1`, `HEAD /hello-world` and HTTP/1.0 responses unchanged | ✅ Pass | `server.js:3`; all targets re-observed, framing intact |
| Initialization, port and start-up output | Import, `listen(3000, …)`, literal port, no host argument, one banner line, empty stderr | ✅ Pass | `server.js:1,4`; 41-byte banner, 0-byte stderr |
| Failure behaviour | Occupied port still exits 1 with `EADDRINUSE` and no banner; no `'error'` listener, retry or fallback port | ✅ Pass | `server.js:4`; second instance observed exiting 1 with empty stdout |
| Change surface | One file modified, one file added, no path deleted or renamed, change confined to the listener body | ✅ Pass | `M server.js`, `A test/good-evening.test.js`; 4 additions and 1 deletion in the service |
| Dependency and configuration surface | Zero packages, no manifest, lockfile or `node_modules`; no environment variable read; no middleware, auth, database, logging or error-handling layer | ✅ Pass | Tree scan; only `http` and five `node:` builtins imported |
| Process-level test suite | Four cases, one `before`, one `after`, hoisted independent constants, spawn-based observation, per-request deadline | ✅ Pass | `test/good-evening.test.js`; 4 cases, 15 assertions, 12 constants |
| Pass gate | Exit 0, `# fail 0`, `# tests` ≥ 4, and a zero-case run treated as a failure | ✅ Pass | Gate run: exit 0, `# tests 4`, `# pass 4`, `# fail 0` |

## 5.2 AAP & Rule Divergences and Gaps

No divergence from a user-specified rule is possible: the project supplied no rules, no environment setup instructions, no environment variables and no secrets, so there was nothing for the delivered code to depart from. The divergences below are departures from the Agent Action Plan's own wording.

| What the AAP Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| The suite is "roughly 78 lines" with four cases and hoisted literals (§0.2.4, §0.6) | 93 lines / 5930 bytes, with the four cases, one `before`, one `after` and the hoisted literals all present (`test/good-evening.test.js`) | The additional lines carry harness elements §0.8.2 itself mandates — piped `spawn` with two accumulator streams, the banner-and-probe readiness gate with its `EADDRINUSE` branch and bounded drain, the deadline-bounded request helper, and the raw HTTP/1.0 probe — plus one assertion per contract value so each row of the response contract is individually readable. §0.2.4 states the figure as "Roughly" and §0.9's pass gate contains no size condition | None on behaviour, on the case count or on the gate, which passes on every run. Traceability only: a reader comparing the file to the plan sees a longer file | Compact the suite toward the planned length, or record the departure beside the file. 1.5h, low priority — the only outstanding item, carried in Section 2.2 |
| Seven contract constants are hoisted and owned by the suite (§0.7) | The seven are declared, plus `SERVER_HOST`, `SERVER_PORT`, `DRAIN_BUDGET_MS`, `NEW_PATH` and `PRESERVED_PATH` (`test/good-evening.test.js:7-15`) | Each extra constant is the single source for a value the harness and the assertions must agree on — the host and port that derive the base URL and the precondition message, the bounded drain, and the two paths — so no value is written twice. §0.7 neither requires nor forbids them | None: all seven named values remain hoisted, independent of `server.js`, and byte-identical to its literals | None required. Closed by the same edit as the row above if the maintainer prefers the literal seven |
| The added statements follow the file's one-statement-per-line convention (§0.6) | Three statements share one physical line at `server.js:2`: the predicate, the header call and the response write | §0.6's own byte-exact four-line / 264-byte prescription — and the candidate it selects — put exactly that text in the file. The specific prescription governs the general convention, and no formulation satisfies both | Readability of one line only. The branch is reachable and correct, proven by 12-byte responses carrying no trailing bytes | None required. Keep the ordering intact in any future edit: the header must be set before the response is framed and the `return` must keep the fallthrough from also writing |
| Existing code structure is not changed (§0.1.2) | The listener became a block-bodied arrow, `(req,res)=>{ … }`, instead of an expression body | A branch ahead of the terminating write is unreachable without a block, and §0.6 prescribes the block form byte for byte | None: the import, the `createServer` call shape, `listen(3000, …)`, the port literal and the banner text are unchanged | None required |
| `curl /hello-world` returns "Hello world" (the request's own wording) | `Hello, World!\n` — 14 bytes including the trailing newline — is preserved and asserted | **Sanctioned.** The request's stronger instructions govern: "Preserve Exactly: existing /hello-world endpoint behavior", "Do not refactor existing /hello-world implementation", and its success criterion's own "(unchanged)". A change that altered those bytes could not be a preservation of them | Correct behaviour: existing consumers of the service receive exactly what they received before | None |

The suite-length departure is the one item that needs a decision from a maintainer, and it does not block release. `test/good-evening.test.js` is a correct and complete oracle: it declares its own expectations rather than importing them from `server.js`, and every contract value is compared against what arrives on the wire. The file is longer than the plan's estimate because the plan's own harness specification — a spawned child with two accumulated streams, a two-condition readiness gate with a bounded drain and a distinct port-conflict verdict, a deadline-bounded request helper, and a raw-socket framing probe — accounts for the difference, and because each row of the response contract is asserted on its own line instead of being folded together. Nothing was added to the case set, and the pass gate reports `# tests 4` on every run. Compacting toward the planned figure is a maintainability choice, not a correctness one: the two routes are to shorten the file without dropping a harness element or an assertion, or to leave it and treat the plan's figure as the estimate it was written as. The same edit is the natural place to reduce the twelve declared constants to the seven the plan names, if strict alignment is preferred.

# 6. Risk Assessment

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| Two suite assertions depend on the runtime's framing: `HEAD` sending no `Content-Length`, and HTTP/1.0 sending `Connection: close` with neither `Content-Length` nor `Keep-Alive`. A Node upgrade that changes framing fails the suite for a reason unrelated to the endpoint | Technical | Medium | Medium | The raw probe is documented in the file as a runtime-drift guard; triage a failure there as a runtime change rather than a regression | Open, accepted |
| The gate is not self-enforcing. With no manifest there is no `test` script, and a run that discovers nothing still exits 0, so exit code alone cannot be trusted | Technical | Medium | Medium | Require `# tests` ≥ 4 in addition to exit 0, using the documented invocation `node --test --test-concurrency=1` | Open |
| Port 3000 is a source literal with no override, so two concurrent runs cannot coexist; the loser exits 1 with `EADDRINUSE` | Technical | Low | High in parallel CI | Run serially, one run per network namespace. The suite already reports it as a precondition rather than a regression | Open, accepted |
| A signal delivered to the test-runner process alone leaves the spawned server holding port 3000, because the teardown hook never runs. A process-group signal, such as a real Ctrl-C, is clean | Technical | Low | Low | Kill the leftover by its own pid, or run each run in its own namespace | Open, accepted |
| The service as delivered terminates no TLS, reads no credential, applies no authorization, CORS policy, security header, rate limit or body-size limit, and binds every interface while its banner names `127.0.0.1` | Security | High if exposed directly | Low behind a proxy | Front it with a proxy that terminates TLS and applies access policy; do not expose port 3000 directly | Open by specification |
| The bind-failure trace on stderr names the absolute source path and line | Security | Low | Medium | Treat the process's stderr as operator-only output; adding an `'error'` listener would change a preserved behaviour | Open by specification |
| A change that adds a response header, a CORS policy or a cookie would not fail the suite, which asserts bodies and the one contract header rather than the absence of others | Security | Medium | Low | Re-check the header set on both branches whenever the listener changes | Open |
| One unstructured start-up line and no health, metric, trace or correlation surface, and no lifecycle line on `SIGTERM` or `SIGINT`, so a supervisor must key on exit codes and the port | Operational | Low | High | Supervise on exit code plus a request to a path whose body is validated; every path returns 200, so status alone proves nothing | Open by specification |
| Exact-match routing is unforgiving at the edge: a client that appends a slash or any query string to `/good-evening` receives `Hello, World!` with status 200 and no diagnostic | Integration | Medium | Medium | Document the exact target, and ensure no proxy appends query parameters to that path | Open by specification |

The two risks that most affect a reader's next step are the transport posture and the enforceability of the gate. The first is a property of the delivered service rather than a defect: the change was required to preserve the existing initialization, port and start-up behaviour, and it adds no middleware, authentication or configuration surface, so the transport and identity layer belongs to whatever fronts the service. The second is a property of a project with no manifest: the documented invocation and its `# tests` ≥ 4 floor are what make the gate meaningful, and any automation that only checks the exit code would pass a run that discovered no test at all.

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (26.5h)" : 26.5
    "Remaining Work (1.5h)" : 1.5
```

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Remaining Work by Priority
    "Low (1.5h)" : 1.5
```

| View | Value |
|---|---|
| Total project hours | 28.0 |
| Completed hours | 26.5 |
| Remaining hours | 1.5 |
| Completion | 95% |
| Requirements met | 29 of 30 |
| Requirements partially met | 1 of 30 |
| Requirements not started | 0 of 30 |
| Remaining work by priority | 1.5h Low; 0h Medium; 0h High |
| Test gate result | Exit 0, 4 tests, 4 passed, 0 failed |

All remaining effort sits in a single low-priority category — realigning the test suite's length and constant set with the plan — and no outstanding work blocks release.

# 8. Summary & Recommendations

The project is **95% complete** against the Agent Action Plan: 26.5 of 28.0 hours delivered, with 1.5 hours outstanding. What was built is a two-file change — one conditional branch added to the existing listener in `server.js`, and a four-case process-level suite in `test/good-evening.test.js` — that makes `/good-evening` answer with 12 bytes of plain text while leaving every other response byte-identical to what it was. Both files parse on Node 22, the suite runs green with `# tests 4`, `# pass 4`, `# fail 0`, and the change introduces no dependency, manifest, configuration file, build step or new serving mechanism. The service still starts with `node server.js` and still prints one line.

What was exercised to prove it works is the ten-row response contract, driven against the running process rather than read from the source. The new endpoint answers `GET`, `POST`, `PUT`, `DELETE` and `PATCH` identically — 200, `text/plain`, `Content-Length: 12`, `Good evening` with no trailing newline — and returns headers with no body for `HEAD`. `GET` and `POST /hello-world` return the unchanged 14-byte greeting with no `Content-Type`; `/`, `/a/b?x=1`, `/good-evening/` and `/good-evening?x=1` all fall through to that same greeting, which is what proves the routing boundary is strict equality on the request target and nothing more; `HEAD /hello-world` stays bodyless with no `Content-Length`; and an HTTP/1.0 request stays close-delimited with no `Content-Length` and no `Keep-Alive`. Start-up, teardown, bind failure and the port-conflict verdict were all observed as well.

What remains is one low-priority item: the suite is 93 lines where the plan estimated roughly 78, and the same edit would reduce the twelve declared constants to the seven the plan names. The additional lines carry harness elements the plan itself specifies and one assertion per contract row, the plan states its figure as approximate, and its pass gate — exit 0, `# fail 0`, `# tests` ≥ 4 — passes on every run. Nothing about behaviour, the case set or the gate changes if the file is left as it stands, which is why the residual is 1.5 hours of traceability work rather than a defect.

The critical path to production is not code. The delivered service terminates no TLS, reads no credential and applies no access policy, no security header, no rate or body-size limit, and it binds every interface while its banner advertises loopback; placing a TLS-terminating proxy with an explicit access policy in front of it is the one step that stands between this branch and safe operation. Two smaller items follow: the bind-failure and banner-less start-up behaviours have no automated check, and `HEAD` and HTTP/1.0 responses on the new path are undefined by the contract and asserted nowhere, so a maintainer should decide whether they belong to it.

| Follow-on work | Hours | In the completion figure? |
|---|---|---|
| Realign the suite's length and constant set with the plan | 1.5 | Yes — this is the 1.5h in Section 2.2 |
| Front the service with a TLS-terminating proxy and access policy | 6.0 | No — outside the plan's stated boundaries |
| Automate the bind-failure and readiness-failure checks | 1.5 | No — the plan routes these to a manual observation |
| Define and assert `HEAD` and HTTP/1.0 on `/good-evening` | 2.0 | No — the plan specifies no such rows |
| Assert the header set on both branches, and assert the gate's test count in automation | 1.5 | No — outside the plan's stated boundaries |
| Record the operating constraints for the service's operators | 0.5 | No — outside the plan's stated boundaries |

Success metrics for the delivered work: the gate passes on every run with four cases and zero failures; both files compile; every row of the response contract is observed byte-exact on the wire; no path in the repository was deleted or renamed; and the delivered tree holds exactly the two intended files. **Production readiness: the code is ready to ship behind a proxy.** It is a correct, minimal, well-covered extension of an existing service, with one low-priority maintainability item and a transport and identity layer that belongs to whatever fronts it — not to the change.

# 9. Development Guide

### System Prerequisites

- **Node.js 22.x** — verified on v22.23.5. The service uses only bundled modules and the global `fetch` and `AbortSignal`, so no package manager step is involved.
- **Bash** and **git** to clone and run the commands below.
- Optional: **curl** for manual checks, and **unshare** with **ip** (iproute2) if you need to run the suite while something else on the host holds port 3000.

No compiler, linter, database, cache, message broker or service dependency is required, and no credential or environment variable is read.

### Environment Setup

```bash
git clone <repository-url>
cd <repository>
```

There is nothing to install. The tree has no `package.json`, no lockfile and no `node_modules`, and the service imports only `http`. Do not run `npm install`: it would create a manifest the change deliberately does not have.

### Dependency Installation

None. Confirm the tree is as expected:

```bash
git ls-files
```

Expected output — exactly two paths:

```
server.js
test/good-evening.test.js
```

### Compile Check

```bash
node --check server.js
node --check test/good-evening.test.js
```

Both exit 0 with no output.

### Application Startup

```bash
node server.js
```

Expected output, exactly one line, nothing on stderr:

```
Server running at http://127.0.0.1:3000/
```

The port is the literal `3000` in the source; there is no host argument and no `PORT` variable is read. The process binds every interface. Stop it with Ctrl-C.

### Verification Steps

In a second terminal, with the service running:

```bash
curl -i http://127.0.0.1:3000/good-evening
```

Expected:

```text
HTTP/1.1 200 OK
Content-Type: text/plain
Date: ...
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 12

Good evening
```

```bash
curl -i http://127.0.0.1:3000/hello-world
```

Expected — no `Content-Type`, 14 bytes, note the trailing newline after `Hello, World!`:

```text
HTTP/1.1 200 OK
Date: ...
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

Confirm the new body carries no trailing newline: `curl -sS http://127.0.0.1:3000/good-evening | wc -c` prints `12`.

### Running the Tests

From the repository root, stop the service first — the suite spawns its own instance on the same literal port:

```bash
node --test --test-concurrency=1
```

Expected summary:

```text
1..4
# tests 4
# suites 0
# pass 4
# fail 0
```

The same suite can be addressed directly:

```bash
node --test --test-concurrency=1 test/good-evening.test.js
```

The gate passes only if the process exits 0, `# fail` is 0, and `# tests` is at least 4. A run that discovers nothing also exits 0, so always check the count and not only the exit code.

If something else on the host holds port 3000, run the gate in its own network namespace so the port is private to the run:

```bash
unshare -rn bash -c 'ip link set lo up; node --test --test-concurrency=1'
```

Loopback must be brought up first, or connections to `127.0.0.1` fail.

### Example Usage

```bash
# The new endpoint, any method on exactly this path
curl -sS http://127.0.0.1:3000/good-evening
# -> Good evening   (12 bytes, no trailing newline)

# The preserved greeting
curl -sS http://127.0.0.1:3000/hello-world
# -> Hello, World!  (14 bytes, with trailing newline)

# A trailing slash or a query string is NOT the new endpoint
curl -sS http://127.0.0.1:3000/good-evening/
# -> Hello, World!
curl -sS 'http://127.0.0.1:3000/good-evening?x=1'
# -> Hello, World!

# Headers only, no body
curl -sS -I http://127.0.0.1:3000/hello-world

# HTTP/1.0 framing
curl -sS -i --http1.0 http://127.0.0.1:3000/hello-world
# -> Connection: close, no Content-Length, preserved 14-byte body
```

### Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| `Error: listen EADDRINUSE: address already in use :::3000`, no banner, exit 1 | Another process already holds port 3000 | `ss -ltn \| grep ':3000 '` to identify it. If it is not yours, run the suite inside `unshare -rn` rather than stopping a process you do not own |
| The suite exits 1 and every case reads `precondition: port 3000 is already in use` | A port conflict, reported as a precondition rather than a product regression | Free the port, or re-run inside a private network namespace |
| The suite exits 1 with `the server did not become ready within 10000 ms: …` | The server printed no banner, never answered a probe, or both; the message names which condition failed | Run `node server.js` by hand and check stdout and stderr |
| `curl: (35) ... wrong version number` | The service speaks plain HTTP only | Use `http://`, and terminate TLS in front of it |
| `PORT=3999 node server.js` still listens on 3000 | The port is a source literal, not configuration | There is no port setting to change; run one instance per host |
| Framing assertions fail after a Node upgrade | `HEAD`'s absent `Content-Length` and HTTP/1.0's `Connection: close` are the runtime's framing decisions | Triage as runtime drift, not an endpoint regression; the suite labels that probe as a drift guard |
| A test run left a server holding port 3000 | The runner was signalled on its own pid, so the teardown hook never ran | Stop the leftover by its own pid, or send the signal to the process group (Ctrl-C in the terminal) |

# 10. Appendices

## A. Command Reference

| Purpose | Command | Expected result |
|---|---|---|
| List delivered paths | `git ls-files` | `server.js`, `test/good-evening.test.js` |
| Compile check | `node --check server.js` | Exit 0, no output |
| Compile check (suite) | `node --check test/good-evening.test.js` | Exit 0, no output |
| Start the service | `node server.js` | One banner line; nothing on stderr |
| Whole-package gate | `node --test --test-concurrency=1` | Exit 0, `# tests 4`, `# pass 4`, `# fail 0` |
| Single-file gate | `node --test --test-concurrency=1 test/good-evening.test.js` | Identical counts |
| Isolated gate run | `unshare -rn bash -c 'ip link set lo up; node --test --test-concurrency=1'` | Identical counts, with port 3000 private to the run |
| Inspect both endpoints | `curl -i http://127.0.0.1:3000/good-evening`; `curl -i http://127.0.0.1:3000/hello-world` | 12-byte and 14-byte bodies respectively |
| Count the new body's bytes | `curl -sS http://127.0.0.1:3000/good-evening \| wc -c` | `12` |
| Check HTTP/1.0 framing | `curl -sS -i --http1.0 http://127.0.0.1:3000/hello-world` | `Connection: close`, no `Content-Length` |
| Find a port holder | `ss -ltn \| grep ':3000 '` | The listening socket, or nothing |
| Review the change | `git diff 3d00f47..HEAD --stat` | `server.js` (4 additions, 1 deletion), `test/good-evening.test.js` (93 additions) |

## B. Port Reference

| Port | Protocol | Bound by | Configurable | Notes |
|---|---|---|---|---|
| 3000 | HTTP/1.1 (plain) | `server.js` — the literal in `listen(3000, …)` | No — it is a source literal and no environment variable is read | Wildcard bind on every interface. One instance per host; a second exits 1 with `EADDRINUSE` and prints no banner |

## C. Key File Locations

| Path | Role | Size |
|---|---|---|
| `server.js` | The entire service: one `http.createServer` listener with the `/good-evening` branch ahead of the preserved terminating write, plus the `listen` call and its banner | 4 lines / 264 bytes |
| `test/good-evening.test.js` | The whole test suite: contract constants, the spawn-and-readiness `before` hook, four cases, the teardown `after` hook | 93 lines / 5930 bytes |

## D. Technology Versions

| Component | Version | Notes |
|---|---|---|
| Node.js | v22.23.5 | Verified; the project's restriction is 22.x and the suite was measured on this build |
| `node:test` / `node:assert` | Bundled | The runner is the runtime's own — no test package, no manifest |
| `node:http` | Bundled | The only import in `server.js` |
| Global `fetch`, `AbortSignal` | Bundled | The suite's HTTP client, with a 2-second deadline per request |
| git | 2.56.1 | Used only to clone and review |

## E. Environment Variable Reference

None. The service reads no environment variable — `PORT` in particular is ignored, and the port is a source literal. The test suite reads none either. No secret or credential is required or supplied.

## F. Developer Tools Guide

| Tool | Use |
|---|---|
| `node --check` | The only static gate available: there is no compiler, linter or formatter in this project, and adding one is outside the change's boundaries |
| `node --test` | The test runner. Always pass `--test-concurrency=1`, because the suite and the service share the literal port 3000 |
| `curl` | The verification client — the service emits `text/plain`, so headers and byte counts are the evidence |
| `od -An -c` | Confirms whether a body ends with a newline, the distinction the two bodies turn on |
| `ss -ltn` | Confirms whether port 3000 is held before starting the service or the suite |
| `unshare -rn` + `ip link set lo up` | Gives a run its own private port 3000 when the host port is occupied by something you must not stop |

## G. Glossary

| Term | Meaning |
|---|---|
| **New endpoint** | `/good-evening` — the one request target that takes the added branch |
| **Preserved fallthrough** | The pre-existing `res.end('Hello, World!\n')`, unchanged and still reached by every other request target |
| **Preserved response** | `Hello, World!` followed by a newline — 14 bytes, with no `Content-Type` set by the application |
| **Strict equality** | The routing rule: the request target must equal `/good-evening` exactly, so a trailing slash or a query string does not match |
| **Runtime framing** | Headers and framing the application does not set: `Date`, `Connection`, `Keep-Alive`, `Content-Length`, the absence of `Content-Length` on `HEAD` and on HTTP/1.0, and `Connection: close` under HTTP/1.0 |
| **Precondition** | A run-level obstacle — port 3000 already in use — reported distinctly from a product failure |
| **Gate** | The documented pass condition: exit 0, `# fail 0`, and `# tests` at least 4 |
