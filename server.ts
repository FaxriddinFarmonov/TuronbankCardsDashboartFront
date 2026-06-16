import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to log requests (useful for debugging)
  app.use((req, res, next) => {
    console.log(`[Proxy Server] ${req.method} ${req.url}`);
    next();
  });

  // Enable JSON parsing
  app.use(express.json());

  // API Proxy endpoint to safely query ngrok backend with proper headers
  app.get('/api/proxy/*', async (req, res) => {
    const endpointPath = req.params[0] || '';
    const queryParams = new URLSearchParams(req.query as any).toString();
    const targetUrl = `https://flashily-coastal-feel.ngrok-free.dev/api/${endpointPath}${queryParams ? '?' + queryParams : ''}`;
    
    try {
      const response = await fetch(targetUrl, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
        }
      });
      
      if (!response.ok) {
        throw new Error(`External API responded with status ${response.status}`);
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error(`[Proxy Error] Fetch to ${targetUrl} failed:`, error.message);
      res.status(502).json({
        error: 'API ma\'lumot manbasi bilan bog\'lanishda xatolik',
        message: error.message,
        endpoint: endpointPath
      });
    }
  });

  // Vite development or production static asset server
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
    console.log(`[Server] Proxy server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Server Fail] Critical failure starting the server:', err);
});
