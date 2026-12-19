import http from 'http';

// Create an HTTP server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!\n');
});

// Start the server
server.listen(8080, () => {
  console.log('Server is listening on port 8080');
});

// send a response to the client
// res.send('Hello from node.js server')
res.send('Hello from node.js server');

// routing requests to different endpoints
if (req.url === '/about') {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('About Us\n');
}

// handling different routes and methods
if (req.method === 'GET' && req.url === '/contact') {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Contact Us\n');
}

// handling query parameters
const url = new URL(req.url, `http://${req.headers.host}`);
const name = url.searchParams.get('name');
if (name) {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Hello, ${name}!\n`);
}

// Static file serving
import fs from 'fs';
import path from 'path';
const filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
fs.readFile(filePath, (err, data) => {
    if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('File not found\n');
    } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    }
});