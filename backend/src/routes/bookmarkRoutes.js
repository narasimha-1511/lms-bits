import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import * as bookmarkController from '../controllers/bookmarkController.js';

const router = Router();

router.post('/', authMiddleware, bookmarkController.createBookmark);
router.get('/', authMiddleware, bookmarkController.getAllBookmarks);
router.get('/video/:videoId', authMiddleware, bookmarkController.getBookmarksByVideo);
router.patch('/:bookmarkId', authMiddleware, bookmarkController.updateBookmark);
router.delete('/:bookmarkId', authMiddleware, bookmarkController.deleteBookmark);

export default router;
