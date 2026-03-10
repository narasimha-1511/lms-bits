import * as noteService from '../services/noteService.js';

export async function createNote(req, res) {
  try {
    const { videoId, courseId, content, timestamp } = req.body;
    if (!videoId || !courseId || !content) {
      return res.status(400).json({ error: 'videoId, courseId, and content are required' });
    }
    const note = await noteService.createNote({
      userId: req.auth.id,
      videoId,
      courseId,
      content,
      timestamp,
    });
    return res.status(201).json({ note });
  } catch (err) {
    console.error('Create note error:', err);
    return res.status(500).json({ error: 'Failed to create note' });
  }
}

export async function getNotesByVideo(req, res) {
  try {
    const notes = await noteService.getNotesByVideo(req.auth.id, req.params.videoId);
    return res.json({ notes });
  } catch (err) {
    console.error('Get notes error:', err);
    return res.status(500).json({ error: 'Failed to get notes' });
  }
}

export async function getNotesByCourse(req, res) {
  try {
    const notes = await noteService.getNotesByCourse(req.auth.id, req.params.courseId);
    return res.json({ notes });
  } catch (err) {
    console.error('Get notes error:', err);
    return res.status(500).json({ error: 'Failed to get notes' });
  }
}

export async function updateNote(req, res) {
  try {
    const note = await noteService.updateNote(req.params.noteId, req.auth.id, req.body);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    return res.json({ note });
  } catch (err) {
    console.error('Update note error:', err);
    return res.status(500).json({ error: 'Failed to update note' });
  }
}

export async function deleteNote(req, res) {
  try {
    const ok = await noteService.deleteNote(req.params.noteId, req.auth.id);
    if (!ok) return res.status(404).json({ error: 'Note not found' });
    return res.json({ message: 'Note deleted' });
  } catch (err) {
    console.error('Delete note error:', err);
    return res.status(500).json({ error: 'Failed to delete note' });
  }
}
