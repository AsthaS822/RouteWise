import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Database } from './db/schema.js';
import { createRoutes } from './api/routes.js';
import { startWorkflowRunner } from './workflows/runner.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;


const allowedOrigins = [
  'http://localhost:3000', // Local Next.js/React
  'http://localhost:5173', // Local Vite
];

app.use(cors({
  origin: function (origin, callback) {
    
    if (!origin) return callback(null, true);
    
    const isLocal = allowedOrigins.includes(origin);
    const isVercel = origin.endsWith('.vercel.app');

    if (isLocal || isVercel) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));


app.use(express.json());

const db = new Database(process.env.DATABASE_URL);

db.init()
  .then(() => {
    console.log('Database initialized');
    
    app.use('/api', createRoutes(db));
    
    app.get('/', (req, res) => {
      res.json({ message: 'Eco-Route Backend is running. Access API at /api' });
    });

    app.get('/health', (req, res) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });
    
    app.listen(PORT, '0.0.0.0', () => { 
      console.log(`Backend server running on port ${PORT}`);
      startWorkflowRunner();
    });
  })
  .catch((error) => {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  });