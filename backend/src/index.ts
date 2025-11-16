import dotenv from 'dotenv';
import { createApp } from './config/app';
import fs from 'fs';
import path from 'path';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3001;
const UPLOAD_PATH = process.env.UPLOAD_PATH || './uploads';

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_PATH)) {
  fs.mkdirSync(UPLOAD_PATH, { recursive: true });
}

const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`🚀 Music Player API running on port ${PORT}`);
  console.log(`📁 Upload path: ${path.resolve(UPLOAD_PATH)}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
const shutdown = () => {
  console.log('\n🛑 Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

export default app;
