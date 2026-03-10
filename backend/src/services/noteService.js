import Note from '../models/Note.js';

export async function createNote({ userId, videoId, courseId, content, timestamp }) {
  return Note.create({ userId, videoId, courseId, content, timestamp: timestamp ?? 0 });
}

export async function getNotesByVideo(userId, videoId) {
  return Note.find({ userId, videoId }).sort({ timestamp: 1 });
}

export async function getNotesByCourse(userId, courseId) {
  return Note.find({ userId, courseId }).sort({ createdAt: -1 });
}

export async function updateNote(noteId, userId, { content, timestamp }) {
  const note = await Note.findOne({ _id: noteId, userId });
  if (!note) return null;
  if (content !== undefined) note.content = content;
  if (timestamp !== undefined) note.timestamp = timestamp;
  await note.save();
  return note;
}

export async function deleteNote(noteId, userId) {
  const result = await Note.deleteOne({ _id: noteId, userId });
  return result.deletedCount > 0;
}
