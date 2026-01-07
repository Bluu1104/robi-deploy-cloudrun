const http = require('http');

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  const now = new Date().toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Cloud Run Auto Deploy</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, sans-serif;
      background: linear-gradient(135deg, #1d2671, #c33764);
      height: 100vh;
      margin: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #fff;
    }

    .card {
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      padding: 30px 40px;
      border-radius: 16px;
      width: 420px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      text-align: center;
    }

    h1 {
      margin-bottom: 10px;
      font-size: 26px;
    }

    .badge {
      display: inline-block;
      background: #00ff9d;
      color: #003b2f;
      padding: 6px 14px;
      border-radius: 20px;
      font-weight: bold;
      margin-bottom: 20px;
    }

    .info {
      text-align: left;
      margin-top: 15px;
      font-size: 15px;
    }

    .info p {
      margin: 8px 0;
    }

    .footer {
      margin-top: 25px;
      font-size: 13px;
      opacity: 0.85;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>🚀 Cloud Run Auto Deploy</h1>
    <div class="badge">LIVE & UPDATED</div>

    <div class="info">
      <p><b>Project</b> : udb-ti-24a1</p>
      <p><b>Repository</b> : robi-deploy-cloudrun</p>
      <p><b>Service</b> : Cloud Build → Cloud Run</p>
      <p><b>Last Update</b> : ${now}</p>
    </div>

    <div class="footer">
      Auto update setiap <b>git push</b><br/>
      © 2026
    </div>
  </div>
</body>
</html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

