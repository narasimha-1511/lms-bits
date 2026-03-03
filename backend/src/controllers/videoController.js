import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import * as uploadService from '../services/uploadService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * POST /api/videos/upload
 * Upload a video file; stores in Cloudinary and returns URL + metadata.
 */
export async function uploadVideo(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'No video file provided' });
  }

  try {
    const filePath = req.file.path;
    const title = req.body.title || req.file.originalname || 'Untitled';

    const result = await uploadService.uploadVideo(filePath, { title });

    await fs.unlink(filePath).catch(() => {});

    return res.status(201).json({
      message: 'Video uploaded successfully',
      video: {
        url: result.url,
        publicId: result.publicId,
        duration: result.duration,
        title,
      },
    });
  } catch (err) {
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    console.error('Upload error:', err);
    return res.status(500).json({
      error: 'Failed to upload video',
      details: err.message || 'Unknown error',
    });
  }
}

/**
 * GET /api/videos
 * List videos from Cloudinary folder.
 */
export async function listVideos(_req, res) {
  try {
    const resources = await uploadService.listVideos();
    const videos = resources.map((r) => ({
      publicId: r.public_id,
      url: r.secure_url,
      duration: r.duration,
      createdAt: r.created_at,
    }));
    return res.json({ videos });
  } catch (err) {
    console.error('List videos error:', err);
    return res.status(500).json({
      error: 'Failed to list videos',
      details: err.message || 'Unknown error',
    });
  }
}

/**
 * DELETE /api/videos/:publicId
 * Delete video from Cloudinary. publicId must be URL-encoded if it contains slashes.
 */
export async function deleteVideo(req, res) {
  const { publicId } = req.params;
  if (!publicId) {
    return res.status(400).json({ error: 'publicId is required' });
  }

  try {
    await uploadService.deleteVideo(publicId);
    return res.json({ message: 'Video deleted successfully' });
  } catch (err) {
    console.error('Delete video error:', err);
    return res.status(500).json({
      error: 'Failed to delete video',
      details: err.message || 'Unknown error',
    });
  }
}
