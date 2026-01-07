const http = require('http');

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <h1>🚀 Cloud Run Auto Deploy</h1>
    <p>Project: <b>udb-ti-24a1</b></p>
    <p>Repo: <b>robi-deploy-cloudrun</b></p>
    <p>Last Update: <b>${new Date().toLocaleString()}</b></p>
    <p>Status: <span style="color:green">LIVE & AUTO UPDATED</span></p>
  `);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
