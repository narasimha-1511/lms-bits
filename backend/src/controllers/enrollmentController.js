import * as enrollmentService from '../services/enrollmentService.js';

export async function enroll(req, res) {
  try {
    const { courseId } = req.params;
    const result = await enrollmentService.enroll(req.auth.id, courseId);
    if (result === null) {
      return res.status(404).json({ error: 'Course not found' });
    }
    return res.status(201).json({
      message: result.already ? 'Already enrolled' : 'Enrolled successfully',
      enrolled: !result.already,
    });
  } catch (err) {
    console.error('Enroll error:', err);
    return res.status(500).json({ error: 'Failed to enroll' });
  }
}

export async function myEnrollments(req, res) {
  try {
    const courses = await enrollmentService.getMyEnrollments(req.auth.id);
    return res.json({ courses });
  } catch (err) {
    console.error('My enrollments error:', err);
    return res.status(500).json({ error: 'Failed to load enrollments' });
  }
}
