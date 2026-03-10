import * as courseService from '../services/courseService.js';
import * as enrollmentService from '../services/enrollmentService.js';
import * as videoRecordService from '../services/videoRecordService.js';

export async function listCourses(req, res) {
  try {
    const instructorId = req.query.instructorId;
    const courses = await courseService.listCourses(
      instructorId ? { instructorId } : {}
    );
    return res.json({ courses });
  } catch (err) {
    console.error('List courses error:', err);
    return res.status(500).json({ error: 'Failed to list courses' });
  }
}

export async function getCourse(req, res) {
  try {
    const course = await courseService.getCourseById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    const videos = await videoRecordService.listByCourse(course.id);
    let enrolled = false;
    if (req.auth?.id) {
      enrolled = await enrollmentService.isEnrolled(req.auth.id, course.id);
    }
    return res.json({ course, videos, enrolled });
  } catch (err) {
    console.error('Get course error:', err);
    return res.status(500).json({ error: 'Failed to get course' });
  }
}

export async function createCourse(req, res) {
  try {
    const { title, description } = req.body;
    const course = await courseService.createCourse({
      title,
      description,
      instructorId: req.auth.id,
    });
    return res.status(201).json({ course });
  } catch (err) {
    console.error('Create course error:', err);
    return res.status(500).json({ error: 'Failed to create course' });
  }
}

export async function updateCourse(req, res) {
  try {
    const course = await courseService.getCourseById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    if (course.instructorId.toString() !== req.auth.id) {
      return res.status(403).json({ error: 'Not your course' });
    }
    const updated = await courseService.updateCourse(
      req.params.id,
      req.auth.id,
      req.body
    );
    return res.json({ course: updated });
  } catch (err) {
    console.error('Update course error:', err);
    return res.status(500).json({ error: 'Failed to update course' });
  }
}

export async function deleteCourse(req, res) {
  try {
    const ok = await courseService.deleteCourse(req.params.id, req.auth.id);
    if (!ok) return res.status(404).json({ error: 'Course not found or not owner' });
    return res.json({ message: 'Course deleted' });
  } catch (err) {
    console.error('Delete course error:', err);
    return res.status(500).json({ error: 'Failed to delete course' });
  }
}
