const express = require('express');
const phoneRoutes = require('./routes/phoneRoutes');

const app = express();

app.use(express.json());

app.use('/api/phones', phoneRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

module.exports = app;
