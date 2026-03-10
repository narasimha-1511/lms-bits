import fs from 'fs/promises';
import * as courseService from '../services/courseService.js';
import * as uploadService from '../services/uploadService.js';
import * as videoRecordService from '../services/videoRecordService.js';

export async function uploadVideo(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'No video file provided' });
  }

  const { courseId } = req.params;
  const course = await courseService.getCourseById(courseId);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  if (course.instructorId.toString() !== req.auth.id) {
    return res.status(403).json({ error: 'Not your course' });
  }

  try {
    const filePath = req.file.path;
    const title = req.body.title || req.file.originalname || 'Untitled';

    const result = await uploadService.uploadVideo(filePath, { title });
    await fs.unlink(filePath).catch(() => {});

    const record = await videoRecordService.addVideoRecord({
      courseId,
      publicId: result.publicId,
      url: result.url,
      title,
      duration: result.duration,
    });

    return res.status(201).json({
      message: 'Video added to course',
      video: {
        id: record.id,
        url: record.url,
        publicId: record.publicId,
        title: record.title,
        duration: record.duration,
      },
    });
  } catch (err) {
    if (req.file?.path) await fs.unlink(req.file.path).catch(() => {});
    console.error('Upload course video error:', err);
    return res.status(500).json({
      error: 'Failed to upload video',
      details: err.message || 'Unknown error',
    });
  }
}

export async function listVideos(req, res) {
  try {
    const course = await courseService.getCourseById(req.params.courseId);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    const videos = await videoRecordService.listByCourse(course.id);
    return res.json({ videos });
  } catch (err) {
    console.error('List course videos error:', err);
    return res.status(500).json({ error: 'Failed to list videos' });
  }
}
