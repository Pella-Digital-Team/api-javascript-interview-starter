import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/index.js';
import redoc from 'redoc-express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/openapi.yml', express.static(path.join(__dirname, '../openapi.yml')));

// Routes
app.use('/api', apiRoutes);

// expose the specification
app.get('/specification', redoc({
  title: 'API Documentation',
  specUrl: '/openapi.yml',
}));

// Health check endpoint
app.get('/healthz', (req, res) => {
  res.json({ 
    message: 'Express API is running',
    status: 'healthy'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

export default app;
