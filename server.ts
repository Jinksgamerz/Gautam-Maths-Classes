import express from 'express';
import { createServer as createViteServer } from 'vite';
import db from './src/db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Leads API
  app.post('/api/leads', (req, res) => {
    try {
      const { studentName, studentClass, parentName, phone, message } = req.body;
      
      if (!studentName || !phone) {
        return res.status(400).json({ error: 'Name and phone are required' });
      }

      const stmt = db.prepare(`
        INSERT INTO leads (studentName, studentClass, parentName, phone, message)
        VALUES (?, ?, ?, ?, ?)
      `);
      
      const info = stmt.run(studentName, studentClass, parentName, phone, message || '');
      
      res.json({ success: true, id: info.lastInsertRowid });
    } catch (error) {
      console.error('Error saving lead:', error);
      res.status(500).json({ error: 'Failed to save lead' });
    }
  });

  app.get('/api/leads', (req, res) => {
    try {
      const stmt = db.prepare('SELECT * FROM leads ORDER BY createdAt DESC');
      const leads = stmt.all();
      res.json({ leads });
    } catch (error) {
      console.error('Error fetching leads:', error);
      res.status(500).json({ error: 'Failed to fetch leads' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving would go here
    // For this environment, we mostly focus on dev mode
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
