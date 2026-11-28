const express = require('express');
const routes = require('./routes/estudiantes.routes');

const app = express();
app.use(express.json());
app.use('/api/v1/estudiantes', routes);
app.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;