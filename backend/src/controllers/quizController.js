import * as quizService from '../services/quizService.js';

export async function upsertQuiz(req, res) {
  try {
    const { videoId } = req.params;
    const { courseId, quizzes } = req.body;
    if (!courseId || !Array.isArray(quizzes)) {
      return res.status(400).json({ error: 'courseId and quizzes array are required' });
    }
    const quiz = await quizService.upsertQuiz(videoId, courseId, quizzes);
    return res.json({ quiz });
  } catch (err) {
    console.error('Upsert quiz error:', err);
    return res.status(500).json({ error: 'Failed to save quiz' });
  }
}

export async function getQuiz(req, res) {
  try {
    const quiz = await quizService.getQuizByVideoId(req.params.videoId);
    if (!quiz) return res.status(404).json({ error: 'No quiz found for this video' });

    const json = quiz.toJSON();
    if (req.auth.role !== 'instructor') {
      json.quizzes = json.quizzes.map(({ answer, ...rest }) => rest);
    }
    return res.json({ quiz: json });
  } catch (err) {
    console.error('Get quiz error:', err);
    return res.status(500).json({ error: 'Failed to get quiz' });
  }
}

export async function submitQuiz(req, res) {
  try {
    const { answers } = req.body;
    if (!Array.isArray(answers)) {
      return res.status(400).json({ error: 'answers array is required' });
    }
    const attempt = await quizService.submitAttempt(req.auth.id, req.params.videoId, answers);
    if (!attempt) return res.status(404).json({ error: 'No quiz found for this video' });
    return res.status(201).json({ attempt });
  } catch (err) {
    console.error('Submit quiz error:', err);
    return res.status(500).json({ error: 'Failed to submit quiz' });
  }
}

export async function getAttempts(req, res) {
  try {
    const attempts = await quizService.getAttempts(req.auth.id, req.params.videoId);
    return res.json({ attempts });
  } catch (err) {
    console.error('Get attempts error:', err);
    return res.status(500).json({ error: 'Failed to get attempts' });
  }
}
