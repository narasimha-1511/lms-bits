import * as bookmarkService from '../services/bookmarkService.js';

export async function createBookmark(req, res) {
  try {
    const { videoId, courseId, timestamp, label } = req.body;
    if (!videoId || !courseId) {
      return res.status(400).json({ error: 'videoId and courseId are required' });
    }
    const bookmark = await bookmarkService.createBookmark({
      userId: req.auth.id,
      videoId,
      courseId,
      timestamp,
      label,
    });
    return res.status(201).json({ bookmark });
  } catch (err) {
    console.error('Create bookmark error:', err);
    return res.status(500).json({ error: 'Failed to create bookmark' });
  }
}

export async function getAllBookmarks(req, res) {
  try {
    const bookmarks = await bookmarkService.getAllBookmarks(req.auth.id);
    return res.json({ bookmarks });
  } catch (err) {
    console.error('Get bookmarks error:', err);
    return res.status(500).json({ error: 'Failed to get bookmarks' });
  }
}

export async function getBookmarksByVideo(req, res) {
  try {
    const bookmarks = await bookmarkService.getBookmarksByVideo(req.auth.id, req.params.videoId);
    return res.json({ bookmarks });
  } catch (err) {
    console.error('Get bookmarks error:', err);
    return res.status(500).json({ error: 'Failed to get bookmarks' });
  }
}

export async function updateBookmark(req, res) {
  try {
    const bookmark = await bookmarkService.updateBookmark(req.params.bookmarkId, req.auth.id, req.body);
    if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
    return res.json({ bookmark });
  } catch (err) {
    console.error('Update bookmark error:', err);
    return res.status(500).json({ error: 'Failed to update bookmark' });
  }
}

export async function deleteBookmark(req, res) {
  try {
    const ok = await bookmarkService.deleteBookmark(req.params.bookmarkId, req.auth.id);
    if (!ok) return res.status(404).json({ error: 'Bookmark not found' });
    return res.json({ message: 'Bookmark deleted' });
  } catch (err) {
    console.error('Delete bookmark error:', err);
    return res.status(500).json({ error: 'Failed to delete bookmark' });
  }
}
