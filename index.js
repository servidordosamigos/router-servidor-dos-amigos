const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt">
    <head>
      <meta charset="UTF-8">
      <title>Painel do Router Web</title>
      <style>
        body { font-family: Arial, sans-serif; background-color: #1a1a2e; color: #fff; text-align: center; padding-top: 50px; }
        .card { background: #16213e; padding: 30px; display: inline-block; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.5); }
        .status { color: #00ff88; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🌐 Router Web Online</h1>
        <p>Status da Rede: <span class="status">ONLINE (24/7)</span></p>
        <p>Servidor a correr na nuvem sem precisar do teu PC ligado!</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Servidor a rodar na porta ${PORT}`);
});
