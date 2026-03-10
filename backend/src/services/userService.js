import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function findByEmail(email) {
  return User.findOne({ email: email.toLowerCase() });
}

export async function findById(id) {
  return User.findById(id);
}

export async function createUser({ email, password, name, role = 'student' }) {
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) throw new Error('Email already registered');

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    email: email.trim().toLowerCase(),
    passwordHash,
    name: (name || email).trim(),
    role,
  });
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}

export async function verifyPassword(email, password) {
  const user = await findByEmail(email);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? { id: user.id, email: user.email, name: user.name, role: user.role } : null;
}
