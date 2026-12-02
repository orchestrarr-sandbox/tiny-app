// A tiny application of the test bed: it answers on /health and says hello. It has no test and no pipeline on purpose.
const http = require('http');
const _ = require('lodash');

const server = http.createServer((request, response) => {
  if (request.url === '/health') {
    response.writeHead(200, { 'Content-Type': 'text/plain' });
    response.end('ok');
    return;
  }
  response.writeHead(200, { 'Content-Type': 'text/plain' });
  response.end(_.capitalize('hello from the tiny application'));
});

server.listen(process.env.PORT || 3000);
