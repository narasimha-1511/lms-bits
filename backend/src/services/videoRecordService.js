import VideoRecord from '../models/VideoRecord.js';

export async function addVideoRecord({ courseId, publicId, url, title, duration, order }) {
  if (order == null) {
    const max = await VideoRecord.findOne({ courseId }).sort({ order: -1 });
    order = max ? max.order + 1 : 1;
  }
  return VideoRecord.create({
    courseId,
    publicId,
    url,
    title: title || 'Untitled',
    duration: duration ?? 0,
    order,
  });
}

export async function listByCourse(courseId) {
  return VideoRecord.find({ courseId }).sort({ order: 1 });
}

export async function deleteByPublicId(publicId) {
  const result = await VideoRecord.deleteOne({ publicId });
  return result.deletedCount > 0;
}
