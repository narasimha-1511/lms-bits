import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import * as noteController from '../controllers/noteController.js';

const router = Router();

router.post('/', authMiddleware, noteController.createNote);
router.get('/video/:videoId', authMiddleware, noteController.getNotesByVideo);
router.get('/course/:courseId', authMiddleware, noteController.getNotesByCourse);
router.patch('/:noteId', authMiddleware, noteController.updateNote);
router.delete('/:noteId', authMiddleware, noteController.deleteNote);

export default router;
