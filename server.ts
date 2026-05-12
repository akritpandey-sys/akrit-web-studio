import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Cloudinary Configuration - handle env var before importing to avoid crash
  let cloudinaryUrl = process.env.CLOUDINARY_URL;
  if (cloudinaryUrl && !cloudinaryUrl.startsWith('cloudinary://')) {
    console.warn("Invalid CLOUDINARY_URL protocol. Attempting auto-fix.");
    cloudinaryUrl = `cloudinary://${cloudinaryUrl}`;
    process.env.CLOUDINARY_URL = cloudinaryUrl;
  }

  // Dynamic import to prevent early crash
  const { v2: cloudinary } = await import('cloudinary');
  if (process.env.CLOUDINARY_URL) {
    try {
      cloudinary.config({
        cloudinary_url: process.env.CLOUDINARY_URL
      });
      console.log('Cloudinary initialized successfully.');
    } catch (err) {
      console.error('Cloudinary config error:', err);
    }
  }

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Akrit Systems Operational' });
  });

  // Proxy for AI generation (server-side to keep key hidden)
  app.post('/api/generate-recommendations', async (req, res) => {
    // This would be moved from client-side if we wanted more security
    res.status(501).json({ error: 'Not implemented' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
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
    console.log(`Akrit High-Performance Server running on http://localhost:${PORT}`);
  });
}

startServer();
