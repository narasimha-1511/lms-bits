import { Router } from 'express';
import { authMiddleware, requireInstructor } from '../middleware/auth.js';
import * as quizController from '../controllers/quizController.js';

const router = Router();

router.put('/:videoId', authMiddleware, requireInstructor, quizController.upsertQuiz);
router.get('/:videoId', authMiddleware, quizController.getQuiz);
router.post('/:videoId/submit', authMiddleware, quizController.submitQuiz);
router.get('/:videoId/attempts', authMiddleware, quizController.getAttempts);

export default router;
