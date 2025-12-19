import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Database } from './db/schema.js';
import { createRoutes } from './api/routes.js';
import { startWorkflowRunner } from './workflows/runner.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const db = new Database(process.env.DATABASE_URL);

db.init()
  .then(() => {
    console.log('✅ Database initialized');
    
    app.use('/api', createRoutes(db));
    
    app.get('/health', (req, res) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });
    
    app.listen(PORT, () => {
      console.log(`🚀 Backend server running on http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`📦 API: http://localhost:${PORT}/api`);
      
      startWorkflowRunner();
    });
  })
  .catch((error) => {
    console.error('❌ Failed to initialize database:', error);
    process.exit(1);
  });

