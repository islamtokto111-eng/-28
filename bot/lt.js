const localtunnel = require('localtunnel');

(async () => {
  const tunnel = await localtunnel({ port: 3000, local_host: '127.0.0.1' });
  require('fs').writeFileSync('url.txt', tunnel.url);
  console.log('Tunnel started at:', tunnel.url);
  tunnel.on('close', () => {
    console.log('Tunnel closed');
  });
})();
