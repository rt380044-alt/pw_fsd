import { write } from 'fs';
import net from 'net';

// Create a TCP server
const server = net.createServer((socket) => {
  console.log('Client connected');
  socket.write("Welcome Client!");
  socket.end();
});

server.listen(8080, () => {
  console.log('Server listening on port 8080');
});