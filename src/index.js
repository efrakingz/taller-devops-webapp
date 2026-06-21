const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;
const API_URL = process.env.API_URL || 'http://api-service:5000';

app.get('/', async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/data`);
    res.send(`
      <!DOCTYPE html>
      <html>
        <head><title>Taller DevOps - WebApp</title></head>
        <body style="font-family: Arial; padding: 20px; background: #1e1e2e; color: #cdd6f4;">
          <h1>🚀 Taller DevOps - WebApp</h1>
          <h2>Datos desde API:</h2>
          <pre style="background:#313244; padding:15px; border-radius:8px;">${JSON.stringify(response.data, null, 2)}</pre>
          <p>Entorno: <strong>${process.env.NODE_ENV || 'development'}</strong></p>
          <p>Puerto: <strong>${PORT}</strong></p>
        </body>
      </html>
    `);
  } catch (err) {
    res.status(500).send(`<h1>Error conectando a API: ${err.message}</h1>`);
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'webapp', port: PORT });
});

app.listen(PORT, () => {
  console.log(`WebApp corriendo en puerto ${PORT}`);
});
