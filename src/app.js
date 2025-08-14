const express = require('express');

const app = express();

// Serve static files (our simple homepage)
app.use(express.static('public'));

// API route for health checks
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Hello from Jenkins Web App!' });
});

module.exports = app;
