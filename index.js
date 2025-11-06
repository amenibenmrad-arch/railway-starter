const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Autoriser toutes les origines (pour dev)
app.use(cors());
const allowedOrigins = [
  'http://localhost:3000',       // dev local
  'https://test2025.fyi/'        // ton nouveau domaine
];
app.get('/', (req, res) => {
  res.send('Bonjour depuis Express 🚀');
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});