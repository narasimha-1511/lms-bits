import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const COURSES_PATH = path.join(__dirname, '../data/courses.json');

async function readCourses() {
  const data = await fs.readFile(COURSES_PATH, 'utf-8').catch(() => '[]');
  return JSON.parse(data);
}

async function writeCourses(courses) {
  await fs.mkdir(path.dirname(COURSES_PATH), { recursive: true });
  await fs.writeFile(COURSES_PATH, JSON.stringify(courses, null, 2));
}

export async function listCourses(opts = {}) {
  const courses = await readCourses();
  if (opts.instructorId) {
    return courses.filter((c) => c.instructorId === opts.instructorId);
  }
  return courses;
}

export async function getCourseById(id) {
  const courses = await readCourses();
  return courses.find((c) => c.id === id) ?? null;
}

export async function createCourse({ title, description, instructorId }) {
  const courses = await readCourses();
  const id = 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
  const course = {
    id,
    title: (title || 'Untitled Course').trim(),
    description: (description || '').trim(),
    instructorId,
    createdAt: new Date().toISOString(),
  };
  courses.push(course);
  await writeCourses(courses);
  return course;
}

export async function updateCourse(id, instructorId, { title, description }) {
  const courses = await readCourses();
  const idx = courses.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  if (courses[idx].instructorId !== instructorId) return null;
  if (title !== undefined) courses[idx].title = title.trim();
  if (description !== undefined) courses[idx].description = description.trim();
  await writeCourses(courses);
  return courses[idx];
}

export async function deleteCourse(id, instructorId) {
  const courses = await readCourses();
  const idx = courses.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  if (courses[idx].instructorId !== instructorId) return false;
  courses.splice(idx, 1);
  await writeCourses(courses);
  return true;
}
