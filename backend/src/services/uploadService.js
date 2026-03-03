import cloudinary from '../config/cloudinary.js';

const UPLOAD_FOLDER = 'lms-bits/videos';

/**
 * Upload video to Cloudinary.
 * @param {string} filePath - Local path from multer (req.file.path)
 * @param {object} options - { title?, resourceType?: 'video' }
 * @returns {Promise<{ url, publicId, duration, secureUrl }>}
 */
export async function uploadVideo(filePath, options = {}) {
  const { title = 'Untitled', resourceType = 'video' } = options;

  const result = await cloudinary.uploader.upload(filePath, {
    resource_type: 'video',
    folder: UPLOAD_FOLDER,
    use_filename: true,
    unique_filename: true,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    duration: result.duration,
    width: result.width,
    height: result.height,
  };
}

/**
 * Delete video from Cloudinary by public_id.
 * @param {string} publicId - Cloudinary public_id
 */
export async function deleteVideo(publicId) {
  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: 'video',
  });
  return result;
}

/**
 * List resources in folder (for listing uploaded videos).
 * @param {string} [folder] - Folder path
 */
export async function listVideos(folder = UPLOAD_FOLDER) {
  const result = await cloudinary.api.resources({
    type: 'upload',
    resource_type: 'video',
    prefix: folder,
    max_results: 100,
  });
  return result.resources || [];
}
