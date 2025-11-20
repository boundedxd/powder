const express = require('express');
const path = require('path');
const app = express();

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Main game route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Wasm.html'));
});

app.get('/Wasm.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'Wasm.html'));
});

// Fallback for any other routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'Wasm.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Powder Toy WASM server running at http://localhost:${PORT}`);
});
