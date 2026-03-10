import Quiz from '../models/Quiz.js';
import QuizAttempt from '../models/QuizAttempt.js';

export async function upsertQuiz(videoId, courseId, quizzes) {
  return Quiz.findOneAndUpdate(
    { videoId },
    { videoId, courseId, quizzes },
    { upsert: true, new: true, runValidators: true }
  );
}

export async function getQuizByVideoId(videoId) {
  return Quiz.findOne({ videoId });
}

export async function submitAttempt(userId, videoId, answers) {
  const quiz = await Quiz.findOne({ videoId });
  if (!quiz) return null;

  const graded = answers.map((a) => {
    const item = quiz.quizzes.id(a.quizItemId);
    return {
      quizItemId: a.quizItemId,
      selectedAnswer: a.selectedAnswer,
      isCorrect: item ? item.answer === a.selectedAnswer : false,
    };
  });

  const score = graded.filter((a) => a.isCorrect).length;
  return QuizAttempt.create({
    userId,
    videoId,
    quizId: quiz._id,
    answers: graded,
    score,
    total: quiz.quizzes.length,
  });
}

export async function getAttempts(userId, videoId) {
  return QuizAttempt.find({ userId, videoId }).sort({ createdAt: -1 });
}
