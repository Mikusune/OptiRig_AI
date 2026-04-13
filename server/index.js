import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import chatRoutes from './routes/chat.js';

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: config.clientUrl,
  credentials: true,
}));

// Routes
app.use('/api/chat', chatRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'OptiRig AI Server is running',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: config.nodeEnv === 'development' ? err.message : undefined,
  });
});

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`\n🚀 OptiRig AI Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${config.nodeEnv}`);
  console.log(`🔌 API Key loaded: ${config.apiKey ? '✓' : '✗'}`);
  console.log(`🌐 CORS enabled for: ${config.clientUrl}\n`);
});
