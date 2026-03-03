import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { getCourseById } from './courseService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENROLLMENTS_PATH = path.join(__dirname, '../data/enrollments.json');

async function readEnrollments() {
  const data = await fs.readFile(ENROLLMENTS_PATH, 'utf-8').catch(() => '[]');
  return JSON.parse(data);
}

async function writeEnrollments(enrollments) {
  await fs.mkdir(path.dirname(ENROLLMENTS_PATH), { recursive: true });
  await fs.writeFile(ENROLLMENTS_PATH, JSON.stringify(enrollments, null, 2));
}

export async function enroll(userId, courseId) {
  const enrollments = await readEnrollments();
  if (enrollments.some((e) => e.userId === userId && e.courseId === courseId)) {
    return { already: true };
  }
  const course = await getCourseById(courseId);
  if (!course) return null;
  enrollments.push({
    userId,
    courseId,
    enrolledAt: new Date().toISOString(),
  });
  await writeEnrollments(enrollments);
  return { already: false };
}

export async function getEnrolledCourseIds(userId) {
  const enrollments = await readEnrollments();
  return enrollments.filter((e) => e.userId === userId).map((e) => e.courseId);
}

export async function getMyEnrollments(userId) {
  const enrollments = await readEnrollments();
  const { getCourseById: getCourse } = await import('./courseService.js');
  const my = enrollments.filter((e) => e.userId === userId);
  const courses = [];
  for (const e of my) {
    const course = await getCourse(e.courseId);
    if (course) courses.push({ ...course, enrolledAt: e.enrolledAt });
  }
  return courses.sort((a, b) => new Date(b.enrolledAt) - new Date(a.enrolledAt));
}

export async function isEnrolled(userId, courseId) {
  const enrollments = await readEnrollments();
  return enrollments.some((e) => e.userId === userId && e.courseId === courseId);
}
