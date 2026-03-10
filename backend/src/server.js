import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';
import { config } from './config/env.js';
import { connectDB } from './config/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function ensureUploadsDir() {
  const uploadsPath = path.join(__dirname, '../uploads');
  await fs.mkdir(uploadsPath, { recursive: true });
}

async function start() {
  await connectDB();
  await ensureUploadsDir();
  app.listen(config.port, () => {
    console.log(`SkillNest Backend running at http://localhost:${config.port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
