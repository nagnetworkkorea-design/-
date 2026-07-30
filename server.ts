import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(process.cwd(), 'data_store.json');

// Middleware to parse large JSON payloads for images/data
app.use(express.json({ limit: '15mb' }));

// Helper to read data store
function readDataStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading data store:', err);
  }
  return null;
}

// Helper to write data store
function writeDataStore(data: any) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing data store:', err);
    return false;
  }
}

// API Routes
app.get('/api/store', (req, res) => {
  const store = readDataStore();
  if (store) {
    res.json({ success: true, data: store });
  } else {
    res.json({ success: false, data: null });
  }
});

app.post('/api/store', (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ success: false, error: 'Invalid payload' });
  }

  const existing = readDataStore() || {};
  const updated = {
    ...existing,
    ...payload,
    updatedAt: new Date().toISOString()
  };

  const success = writeDataStore(updated);
  if (success) {
    res.json({ success: true, data: updated });
  } else {
    res.status(500).json({ success: false, error: 'Failed to save data' });
  }
});

async function startServer() {
  // Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
