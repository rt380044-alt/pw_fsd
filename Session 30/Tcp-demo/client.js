import net from 'net';

// Connect to server
const client = net.createConnection({ port: 8080 }, () => {
  console.log('Connected to server');
});

client.on('data', (data) => {
  console.log(data.toString());
  client.end();
});

client.on('end', () => {
  console.log('Disconnected from server');
});

