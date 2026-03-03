import express from 'express';
import * as enrollmentController from '../controllers/enrollmentController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/my-courses', authMiddleware, enrollmentController.myEnrollments);

export default router;
