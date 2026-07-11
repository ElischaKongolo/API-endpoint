const http = require('http');

const PORT = process.env.PORT || 3000;

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/hello') {
    return json(res, 200, { message: 'Hello from server', time: new Date().toISOString() });
  }

  if (req.method === 'POST' && req.url === '/api/echo') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      if (!body) return json(res, 400, { error: 'Missing JSON body' });
      try {
        return json(res, 200, JSON.parse(body));
      } catch {
        return json(res, 400, { error: 'Invalid JSON' });
      }
    });
    return;
  }

  json(res, 404, { error: 'Not found' });
}).listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});

