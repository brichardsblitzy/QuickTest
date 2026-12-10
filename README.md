# QuickTest

A minimal Node.js HTTP server: a `Hello, World` smoke-test fixture with no domain logic.

Run it with `node server.js`.

`npm install` installs the one dependency, Express 4, declared in `package.json`; the code loads it with CommonJS `require` and there is no `npm start` script.

On start it binds TCP port 3000 on all interfaces, or the port in the `PORT` environment variable when that is set, and logs `Server running at http://127.0.0.1:<port>/` once; a command-line argument changes nothing.

`GET /` gets HTTP 200 with the plain-text body `Hello, World!` followed by a newline, or 304 when a conditional request's `If-None-Match` matches the response `ETag`; `HEAD /` is answered from the same route with the same headers and no body, and `OPTIONS /` is answered by Express with 200 and `Allow: GET,HEAD`; every path that matches no route, and every method without one, gets Express's 404 response, and there is no request parsing, no error handling and no middleware.
