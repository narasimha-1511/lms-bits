import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCourse } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function CreateCourse() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role !== 'instructor') {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const course = await createCourse(title.trim(), description.trim());
      navigate(`/courses/${course.id}`);
    } catch {
      setError('Failed to create course');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="create-course-page">
      <h2>Create Course</h2>
      <form onSubmit={handleSubmit} className="create-course-form">
        <div className="form-group">
          <label htmlFor="course-title">Title</label>
          <input
            id="course-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Course title"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="course-desc">Description</label>
          <textarea
            id="course-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of the course"
            rows={4}
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Course'}
        </button>
      </form>
    </section>
  );
}
