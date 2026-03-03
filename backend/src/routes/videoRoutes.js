import express from 'express';
import * as videoController from '../controllers/videoController.js';
import { uploadVideoMiddleware } from '../middleware/upload.js';

const router = express.Router();

router.post('/upload', uploadVideoMiddleware, videoController.uploadVideo);
router.get('/', videoController.listVideos);
router.delete('/:publicId', videoController.deleteVideo);

export default router;
