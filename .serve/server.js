const http = require('http');
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..');

const mimes = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript' };

http.createServer((req, res) => {
  let file = req.url === '/' ? '/index.html' : req.url;
  let fp = path.join(dir, file);
  let ct = mimes[path.extname(fp)] || 'text/plain';
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); }
    else { res.writeHead(200, { 'Content-Type': ct + '; charset=utf-8' }); res.end(data); }
  });
}).listen(8765, () => console.log('Server running at http://localhost:8765'));
