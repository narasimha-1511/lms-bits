import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getQuiz, upsertQuiz } from '../api/client';
import type { QuizItem } from '../api/client';

interface EditableQuizItem {
  time: string;
  question: string;
  options: string[];
  answer: string;
}

function emptyItem(): EditableQuizItem {
  return { time: '0', question: '', options: ['', '', '', ''], answer: '0' };
}

export function QuizEditor() {
  const { courseId, videoId } = useParams<{ courseId: string; videoId: string }>();
  const decodedVideoId = videoId ? decodeURIComponent(videoId) : '';

  const [items, setItems] = useState<EditableQuizItem[]>([emptyItem()]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!decodedVideoId) return;
    getQuiz(decodedVideoId)
      .then((quiz) => {
        if (quiz.quizzes.length > 0) {
          setItems(
            quiz.quizzes.map((q: QuizItem) => ({
              time: String(q.time),
              question: q.question,
              options: [...q.options],
              answer: String(q.answer ?? 0),
            }))
          );
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [decodedVideoId]);

  const updateItem = (index: number, field: string, value: string) => {
    setItems((prev) => {
      const copy = [...prev];
      if (field === 'question' || field === 'time' || field === 'answer') {
        copy[index] = { ...copy[index], [field]: value };
      }
      return copy;
    });
  };

  const updateOption = (itemIndex: number, optIndex: number, value: string) => {
    setItems((prev) => {
      const copy = [...prev];
      const opts = [...copy[itemIndex].options];
      opts[optIndex] = value;
      copy[itemIndex] = { ...copy[itemIndex], options: opts };
      return copy;
    });
  };

  const addItem = () => setItems((prev) => [...prev, emptyItem()]);

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!courseId || !decodedVideoId) return;
    setMessage('');
    setSaving(true);
    try {
      const quizzes: QuizItem[] = items.map((it) => ({
        time: parseFloat(it.time) || 0,
        question: it.question,
        options: it.options,
        answer: parseInt(it.answer) || 0,
      }));
      await upsertQuiz(decodedVideoId, courseId, quizzes);
      setMessage('Quiz saved successfully!');
    } catch {
      setMessage('Failed to save quiz.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-message"><span className="spinner" /> Loading...</div>;

  return (
    <section className="quiz-editor">
      <Link to={`/courses/${courseId}`} className="back-link">&larr; Back to course</Link>
      <h2>Quiz Editor</h2>

      {items.map((item, i) => (
        <div key={i} className="quiz-item-card">
          <h4>Question {i + 1}</h4>
          <div className="form-group">
            <label>Time (seconds into video)</label>
            <input
              type="number"
              value={item.time}
              onChange={(e) => updateItem(i, 'time', e.target.value)}
              min="0"
              step="1"
            />
          </div>
          <div className="form-group">
            <label>Question</label>
            <input
              type="text"
              value={item.question}
              onChange={(e) => updateItem(i, 'question', e.target.value)}
              placeholder="Enter your question"
            />
          </div>
          {item.options.map((opt, j) => (
            <div className="form-group" key={j}>
              <label>Option {j + 1}</label>
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(i, j, e.target.value)}
                placeholder={`Option ${j + 1}`}
              />
            </div>
          ))}
          <div className="form-group">
            <label>Correct Answer (0-3)</label>
            <input
              type="number"
              value={item.answer}
              onChange={(e) => updateItem(i, 'answer', e.target.value)}
              min="0"
              max="3"
            />
          </div>
          {items.length > 1 && (
            <button className="btn btn-danger btn-sm quiz-item-remove" onClick={() => removeItem(i)}>
              Remove Question
            </button>
          )}
        </div>
      ))}

      <div className="quiz-editor-actions">
        <button className="btn btn-secondary" onClick={addItem}>
          + Add Question
        </button>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save Quiz'}
        </button>
      </div>

      {message && (
        <p style={{ marginTop: '1rem', color: message.includes('success') ? 'var(--success)' : 'var(--error)' }}>
          {message}
        </p>
      )}
    </section>
  );
}
