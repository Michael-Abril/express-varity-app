const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({
    app: 'Express Varity App',
    status: 'live',
    timestamp: new Date().toISOString()
  });
});

// Clients endpoint
app.get('/clients', (req, res) => {
  res.json([
    { id: 1, name: 'Acme Corp', email: 'acme@example.com' },
    { id: 2, name: 'Globex Inc', email: 'globex@example.com' }
  ]);
});

// Orders endpoint
app.get('/orders', (req, res) => {
  res.json([
    { id: 1, clientId: 1, amount: 1500, status: 'completed' },
    { id: 2, clientId: 2, amount: 2200, status: 'pending' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
