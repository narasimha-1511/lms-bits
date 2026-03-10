import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';

export async function enroll(userId, courseId) {
  const existing = await Enrollment.findOne({ userId, courseId });
  if (existing) return { already: true };

  const course = await Course.findById(courseId);
  if (!course) return null;

  await Enrollment.create({ userId, courseId });
  return { already: false };
}

export async function getEnrolledCourseIds(userId) {
  const enrollments = await Enrollment.find({ userId });
  return enrollments.map((e) => e.courseId.toString());
}

export async function getMyEnrollments(userId) {
  const enrollments = await Enrollment.find({ userId }).sort({ enrolledAt: -1 });
  const courses = [];
  for (const e of enrollments) {
    const course = await Course.findById(e.courseId);
    if (course) {
      const json = course.toJSON();
      json.enrolledAt = e.enrolledAt.toISOString();
      courses.push(json);
    }
  }
  return courses;
}

export async function isEnrolled(userId, courseId) {
  const enrollment = await Enrollment.findOne({ userId, courseId });
  return !!enrollment;
}
