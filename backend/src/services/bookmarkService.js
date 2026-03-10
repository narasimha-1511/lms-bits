import Bookmark from '../models/Bookmark.js';

export async function createBookmark({ userId, videoId, courseId, timestamp, label }) {
  return Bookmark.create({ userId, videoId, courseId, timestamp: timestamp ?? 0, label: label || '' });
}

export async function getAllBookmarks(userId) {
  return Bookmark.find({ userId }).sort({ createdAt: -1 });
}

export async function getBookmarksByVideo(userId, videoId) {
  return Bookmark.find({ userId, videoId }).sort({ timestamp: 1 });
}

export async function updateBookmark(bookmarkId, userId, { timestamp, label }) {
  const bookmark = await Bookmark.findOne({ _id: bookmarkId, userId });
  if (!bookmark) return null;
  if (timestamp !== undefined) bookmark.timestamp = timestamp;
  if (label !== undefined) bookmark.label = label;
  await bookmark.save();
  return bookmark;
}

export async function deleteBookmark(bookmarkId, userId) {
  const result = await Bookmark.deleteOne({ _id: bookmarkId, userId });
  return result.deletedCount > 0;
}
