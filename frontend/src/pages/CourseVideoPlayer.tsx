import { useParams, Link } from 'react-router-dom';
import { useEffect, useState, useRef, useCallback } from 'react';
import {
  getCourse,
  getQuiz,
  submitQuiz,
  getQuizAttempts,
  getNotesByVideo,
  createNote,
  updateNote,
  deleteNote,
  getBookmarksByVideo,
  createBookmark,
  deleteBookmark,
} from '../api/client';
import type { CourseVideo, QuizItem, QuizAttempt, Note, Bookmark } from '../api/client';
import { QuizOverlay } from '../components/QuizOverlay';
import { NotesPanel } from '../components/NotesPanel';
import { BookmarkPanel } from '../components/BookmarkPanel';

type Tab = 'notes' | 'bookmarks' | 'results';

export function CourseVideoPlayer() {
  const { courseId, publicId } = useParams<{ courseId: string; publicId: string }>();
  const [video, setVideo] = useState<CourseVideo | null>(null);
  const [loading, setLoading] = useState(true);

  // Quiz state
  const [quizItems, setQuizItems] = useState<QuizItem[]>([]);
  const [activeQuiz, setActiveQuiz] = useState<QuizItem | null>(null);
  const [triggeredTimes, setTriggeredTimes] = useState<Set<number>>(new Set());
  const [quizAnswers, setQuizAnswers] = useState<{ quizItemId: string; selectedAnswer: number }[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);

  // Notes & Bookmarks state
  const [notes, setNotes] = useState<Note[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>('notes');

  const videoRef = useRef<HTMLVideoElement>(null);
  const decodedPublicId = publicId ? decodeURIComponent(publicId) : '';

  useEffect(() => {
    if (!courseId || !decodedPublicId) return;
    getCourse(courseId)
      .then((data) => {
        const v = data.videos.find((x) => x.publicId === decodedPublicId);
        setVideo(v ?? null);
      })
      .finally(() => setLoading(false));

    // Load quiz
    getQuiz(decodedPublicId)
      .then((quiz) => setQuizItems(quiz.quizzes))
      .catch(() => {});

    // Load notes & bookmarks
    getNotesByVideo(decodedPublicId).then(setNotes).catch(() => {});
    getBookmarksByVideo(decodedPublicId).then(setBookmarks).catch(() => {});

    // Load attempts
    getQuizAttempts(decodedPublicId).then(setAttempts).catch(() => {});
  }, [courseId, decodedPublicId]);

  // Time update handler for quiz triggers
  const handleTimeUpdate = useCallback(() => {
    if (!videoRef.current) return;
    const time = Math.floor(videoRef.current.currentTime);
    setCurrentTime(videoRef.current.currentTime);

    if (activeQuiz) return;
    for (const item of quizItems) {
      const quizTime = Math.floor(item.time);
      if (time === quizTime && !triggeredTimes.has(quizTime)) {
        videoRef.current.pause();
        setActiveQuiz(item);
        setTriggeredTimes((s) => new Set(s).add(quizTime));
        break;
      }
    }
  }, [quizItems, activeQuiz, triggeredTimes]);

  const handleQuizAnswer = (selectedIndex: number, _isCorrect: boolean) => {
    if (!activeQuiz?.id) return;
    setQuizAnswers((prev) => [...prev, { quizItemId: activeQuiz.id!, selectedAnswer: selectedIndex }]);
  };

  const handleQuizContinue = () => {
    setActiveQuiz(null);
    videoRef.current?.play();

    // If all quizzes answered, submit
    const answered = quizAnswers.length + 1; // +1 for the one just answered in handleQuizAnswer
    if (answered >= quizItems.length && courseId) {
      const finalAnswers = quizAnswers;
      if (finalAnswers.length > 0) {
        submitQuiz(decodedPublicId, finalAnswers)
          .then((attempt) => setAttempts((prev) => [attempt, ...prev]))
          .catch(() => {});
      }
    }
  };

  const seekTo = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      videoRef.current.play();
    }
  };

  // Notes handlers
  const handleAddNote = async (content: string, timestamp: number) => {
    if (!courseId) return;
    const note = await createNote(decodedPublicId, courseId, content, timestamp);
    setNotes((prev) => [...prev, note].sort((a, b) => a.timestamp - b.timestamp));
  };

  const handleUpdateNote = async (noteId: string, content: string) => {
    const updated = await updateNote(noteId, { content });
    setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
  };

  const handleDeleteNote = async (noteId: string) => {
    await deleteNote(noteId);
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  };

  // Bookmarks handlers
  const handleAddBookmark = async (timestamp: number, label: string) => {
    if (!courseId) return;
    const bm = await createBookmark(decodedPublicId, courseId, timestamp, label);
    setBookmarks((prev) => [...prev, bm].sort((a, b) => a.timestamp - b.timestamp));
  };

  const handleDeleteBookmark = async (bookmarkId: string) => {
    await deleteBookmark(bookmarkId);
    setBookmarks((prev) => prev.filter((b) => b.id !== bookmarkId));
  };

  if (loading) return <div className="page-message"><span className="spinner" /> Loading...</div>;
  if (!video) return <div className="page-message error">Video not found.</div>;

  return (
    <section className="player-page">
      <Link to={`/courses/${courseId}`} className="back-link">&larr; Back to course</Link>
      <div className="player-wrapper" style={{ position: 'relative' }}>
        <video
          ref={videoRef}
          src={video.url}
          controls
          className="video-player"
          onTimeUpdate={handleTimeUpdate}
        >
          Your browser does not support the video tag.
        </video>
        <h3 className="player-title">{video.title}</h3>

        {activeQuiz && (
          <QuizOverlay
            quizItem={activeQuiz}
            onAnswer={handleQuizAnswer}
            onContinue={handleQuizContinue}
          />
        )}
      </div>

      {/* Tabs */}
      <div className="player-tabs">
        <button
          className={`player-tab${activeTab === 'notes' ? ' active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes ({notes.length})
        </button>
        <button
          className={`player-tab${activeTab === 'bookmarks' ? ' active' : ''}`}
          onClick={() => setActiveTab('bookmarks')}
        >
          Bookmarks ({bookmarks.length})
        </button>
        <button
          className={`player-tab${activeTab === 'results' ? ' active' : ''}`}
          onClick={() => setActiveTab('results')}
        >
          Quiz Results ({attempts.length})
        </button>
      </div>

      <div className="player-tab-content">
        {activeTab === 'notes' && (
          <NotesPanel
            notes={notes}
            currentTime={currentTime}
            onAdd={handleAddNote}
            onUpdate={handleUpdateNote}
            onDelete={handleDeleteNote}
            onSeek={seekTo}
          />
        )}
        {activeTab === 'bookmarks' && (
          <BookmarkPanel
            bookmarks={bookmarks}
            currentTime={currentTime}
            onAdd={handleAddBookmark}
            onDelete={handleDeleteBookmark}
            onSeek={seekTo}
          />
        )}
        {activeTab === 'results' && (
          <div className="quiz-results">
            {attempts.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
                No quiz attempts yet. Complete quizzes during video playback.
              </p>
            ) : (
              attempts.map((a) => (
                <div key={a.id} className="quiz-result-item">
                  <span className="quiz-result-score">
                    {a.score}/{a.total}
                  </span>
                  <span className="quiz-result-date">
                    {new Date(a.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
