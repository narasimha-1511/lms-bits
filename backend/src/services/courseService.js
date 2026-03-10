import Course from '../models/Course.js';

export async function listCourses(opts = {}) {
  const filter = {};
  if (opts.instructorId) filter.instructorId = opts.instructorId;
  return Course.find(filter).sort({ createdAt: -1 });
}

export async function getCourseById(id) {
  return Course.findById(id);
}

export async function createCourse({ title, description, instructorId }) {
  return Course.create({
    title: (title || 'Untitled Course').trim(),
    description: (description || '').trim(),
    instructorId,
  });
}

export async function updateCourse(id, instructorId, { title, description }) {
  const course = await Course.findById(id);
  if (!course) return null;
  if (course.instructorId.toString() !== instructorId) return null;
  if (title !== undefined) course.title = title.trim();
  if (description !== undefined) course.description = description.trim();
  await course.save();
  return course;
}

export async function deleteCourse(id, instructorId) {
  const course = await Course.findById(id);
  if (!course) return false;
  if (course.instructorId.toString() !== instructorId) return false;
  await course.deleteOne();
  return true;
}
