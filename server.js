const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });

  res.end(`
    <html>
      <head>
        <title>Cloud Run Auto Deploy</title>
        <style>
          body {
            font-family: Arial;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            text-align: center;
            padding-top: 100px;
          }
          h1 {
            font-size: 48px;
          }
          p {
            font-size: 22px;
          }
        </style>
      </head>
      <body>
        <h1>🚀 AUTO DEPLOY BERHASIL</h1>
        <p>Project: udb-ti-24a1</p>
        <p>Repo: robi-deploy-cloudrun</p>
        <p>Deploy Time: ${new Date()}</p>
      </body>
    </html>
  `);
});

const PORT = process.env.PORT || 8080;
server.listen(PORT);
