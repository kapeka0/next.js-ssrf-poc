// Custom server — intentionally does NOT set __NEXT_PRIVATE_ORIGIN
// so the action forwarding logic derives origin from the Host header.
const http = require('http');
const next = require('next');

const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  http.createServer((req, res) => {
    handle(req, res);
  }).listen(3000, () => {
    console.log('> Next.js custom server listening on http://localhost:3000');
  });
});
