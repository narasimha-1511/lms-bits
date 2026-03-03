import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';
import { config } from './config/env.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function ensureUploadsDir() {
  const uploadsPath = path.join(__dirname, '../uploads');
  await fs.mkdir(uploadsPath, { recursive: true });
}

ensureUploadsDir()
  .then(() => {
    app.listen(config.port, () => {
      console.log(`LMS Backend running at http://localhost:${config.port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
