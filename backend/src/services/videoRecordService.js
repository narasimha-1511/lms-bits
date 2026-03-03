import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RECORDS_PATH = path.join(__dirname, '../data/videoRecords.json');

async function readRecords() {
  const data = await fs.readFile(RECORDS_PATH, 'utf-8').catch(() => '[]');
  return JSON.parse(data);
}

async function writeRecords(records) {
  await fs.mkdir(path.dirname(RECORDS_PATH), { recursive: true });
  await fs.writeFile(RECORDS_PATH, JSON.stringify(records, null, 2));
}

export async function addVideoRecord({ courseId, publicId, url, title, duration, order }) {
  const records = await readRecords();
  const id = 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
  const maxOrder = records.filter((r) => r.courseId === courseId).reduce((m, r) => Math.max(m, r.order ?? 0), 0);
  const record = {
    id,
    courseId,
    publicId,
    url,
    title: title || 'Untitled',
    duration: duration ?? 0,
    order: order ?? maxOrder + 1,
    createdAt: new Date().toISOString(),
  };
  records.push(record);
  await writeRecords(records);
  return record;
}

export async function listByCourse(courseId) {
  const records = await readRecords();
  return records
    .filter((r) => r.courseId === courseId)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function deleteByPublicId(publicId) {
  const records = await readRecords();
  const filtered = records.filter((r) => r.publicId !== publicId);
  if (filtered.length === records.length) return false;
  await writeRecords(filtered);
  return true;
}
