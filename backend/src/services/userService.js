import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USERS_PATH = path.join(__dirname, '../data/users.json');

async function readUsers() {
  const data = await fs.readFile(USERS_PATH, 'utf-8').catch(() => '[]');
  return JSON.parse(data);
}

async function writeUsers(users) {
  await fs.mkdir(path.dirname(USERS_PATH), { recursive: true });
  await fs.writeFile(USERS_PATH, JSON.stringify(users, null, 2));
}

export async function findByEmail(email) {
  const users = await readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export async function findById(id) {
  const users = await readUsers();
  return users.find((u) => u.id === id) ?? null;
}

export async function createUser({ email, password, name, role = 'student' }) {
  const users = await readUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered');
  }
  const id = 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
  const hashed = await bcrypt.hash(password, 10);
  const user = { id, email: email.trim().toLowerCase(), passwordHash: hashed, name: (name || email).trim(), role };
  users.push(user);
  await writeUsers(users);
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}

export async function verifyPassword(email, password) {
  const user = await findByEmail(email);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? { id: user.id, email: user.email, name: user.name, role: user.role } : null;
}
