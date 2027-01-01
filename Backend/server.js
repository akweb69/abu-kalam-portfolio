import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, closeDB } from './src/config/db.js';
import projectsRouter from './src/routes/projects.routes.js';
import messagesRouter from './src/routes/messages.routes.js';
import skillsRouter from './src/routes/skills.routes.js';
import trackerRouter from './src/routes/tracker.routes.js';
import namazRouter from './src/routes/namaz.routes.js';
import savingsRouter from './src/routes/savings.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root & Health Check routes
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'MyPortfolio Backend API',
    endpoints: ['/api/health', '/api/projects', '/api/messages', '/api/skills', '/api/tracker', '/api/namaz', '/api/savings'],
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend API is running smoothly',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/projects', projectsRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/skills', skillsRouter);
app.use('/api/tracker', trackerRouter);
app.use('/api/namaz', namazRouter);
app.use('/api/savings', savingsRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Resource not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// Start Server locally (Vercel invokes the exported Express app as a serverless function)
if (!process.env.VERCEL) {
  const server = app.listen(PORT, () => {
    console.log(`🚀 Backend Server running at http://localhost:${PORT}`);
    console.log(`🩺 Health check available at http://localhost:${PORT}/api/health`);

    // Connect to MongoDB
    connectDB().catch(() => {});
  });

  // Graceful shutdown
  const handleExit = async () => {
    console.log('\nShutting down server...');
    server.close(async () => {
      await closeDB();
      process.exit(0);
    });
  };

  process.on('SIGINT', handleExit);
  process.on('SIGTERM', handleExit);
}

export default app;
