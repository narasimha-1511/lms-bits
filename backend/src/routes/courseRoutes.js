import express from 'express';
import * as courseController from '../controllers/courseController.js';
import * as courseVideoController from '../controllers/courseVideoController.js';
import * as enrollmentController from '../controllers/enrollmentController.js';
import { authMiddleware } from '../middleware/auth.js';
import { requireInstructor } from '../middleware/auth.js';
import { uploadVideoMiddleware } from '../middleware/upload.js';

const router = express.Router();

router.get('/', courseController.listCourses);
router.get('/:id', courseController.getCourse);

router.post('/', authMiddleware, requireInstructor, courseController.createCourse);
router.patch('/:id', authMiddleware, requireInstructor, courseController.updateCourse);
router.delete('/:id', authMiddleware, requireInstructor, courseController.deleteCourse);

router.post('/:courseId/enroll', authMiddleware, enrollmentController.enroll);

router.post(
  '/:courseId/videos',
  authMiddleware,
  requireInstructor,
  uploadVideoMiddleware,
  courseVideoController.uploadVideo
);

export default router;
