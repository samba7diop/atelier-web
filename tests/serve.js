const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const port = Number(process.env.PORT || 4173);
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch (error) {
    response.writeHead(400).end('Invalid URL');
    return;
  }

  const filePath = path.resolve(root, `.${pathname.replace(/\//g, path.sep)}`);
  if (filePath !== root && !filePath.startsWith(root + path.sep)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  const target = path.join(filePath, 'index.html');
  const requestedFile = pathname.endsWith('/') ? target : filePath;
  fs.readFile(requestedFile, (error, content) => {
    if (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500).end('Not found');
      return;
    }

    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(requestedFile)] || 'application/octet-stream'
    });
    response.end(content);
  });
}).listen(port, '127.0.0.1', () => {
  console.log(`Test server ready at http://127.0.0.1:${port}`);
});
