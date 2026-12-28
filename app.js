const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello from my first CI / CD project', version: 'v2' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;