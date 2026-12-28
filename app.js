const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello from my backend', version: 'v1' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;