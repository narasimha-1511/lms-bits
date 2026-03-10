import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL ?? '';

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

// ── Auth ──

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export async function login(email: string, password: string) {
  const { data } = await api.post<{ user: AuthUser; token: string }>('/api/auth/login', {
    email,
    password,
  });
  return data;
}

export async function register(email: string, password: string, name?: string, role?: string) {
  const { data } = await api.post<{ user: AuthUser; token: string }>('/api/auth/register', {
    email,
    password,
    name,
    role,
  });
  return data;
}

export async function getMe(): Promise<AuthUser> {
  const { data } = await api.get<{ user: AuthUser }>('/api/auth/me');
  return data.user;
}

// ── Legacy Videos ──

export async function listVideos() {
  const { data } = await api.get<{ videos: import('../types/video').Video[] }>('/api/videos');
  return data.videos;
}

export async function uploadVideo(file: File, title?: string) {
  const formData = new FormData();
  formData.append('video', file);
  if (title) formData.append('title', title);
  const { data } = await api.post<import('../types/video').UploadResponse>(
    '/api/videos/upload',
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    }
  );
  return data;
}

export async function deleteVideo(publicId: string) {
  const encoded = encodeURIComponent(publicId);
  await api.delete(`/api/videos/${encoded}`);
}

// ── Courses ──

export interface Course {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  createdAt: string;
}

export interface CourseVideo {
  id: string;
  courseId: string;
  publicId: string;
  url: string;
  title: string;
  duration?: number;
  order?: number;
}

export interface CourseDetailResponse {
  course: Course;
  videos: CourseVideo[];
  enrolled: boolean;
}

export async function listCourses(instructorId?: string) {
  const params = instructorId ? { instructorId } : {};
  const { data } = await api.get<{ courses: Course[] }>('/api/courses', { params });
  return data.courses;
}

export async function getCourse(id: string) {
  const { data } = await api.get<CourseDetailResponse>(`/api/courses/${id}`);
  return data;
}

export async function createCourse(title: string, description: string) {
  const { data } = await api.post<{ course: Course }>('/api/courses', { title, description });
  return data.course;
}

export async function getMyEnrollments() {
  const { data } = await api.get<{ courses: Course[] }>('/api/enrollments/my-courses');
  return data.courses;
}

export async function enrollInCourse(courseId: string) {
  await api.post(`/api/courses/${courseId}/enroll`);
}

export async function uploadCourseVideo(courseId: string, file: File, title?: string) {
  const formData = new FormData();
  formData.append('video', file);
  if (title) formData.append('title', title);
  const { data } = await api.post<{ video: CourseVideo }>(
    `/api/courses/${courseId}/videos`,
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );
  return data;
}

// ── Quiz ──

export interface QuizItem {
  id?: string;
  time: number;
  question: string;
  options: string[];
  answer?: number;
}

export interface Quiz {
  id: string;
  videoId: string;
  courseId: string;
  quizzes: QuizItem[];
}

export interface QuizAttemptAnswer {
  quizItemId: string;
  selectedAnswer: number;
  isCorrect?: boolean;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  videoId: string;
  quizId: string;
  answers: QuizAttemptAnswer[];
  score: number;
  total: number;
  createdAt: string;
}

export async function upsertQuiz(videoId: string, courseId: string, quizzes: QuizItem[]) {
  const { data } = await api.put<{ quiz: Quiz }>(`/api/quizzes/${encodeURIComponent(videoId)}`, {
    courseId,
    quizzes,
  });
  return data.quiz;
}

export async function getQuiz(videoId: string) {
  const { data } = await api.get<{ quiz: Quiz }>(`/api/quizzes/${encodeURIComponent(videoId)}`);
  return data.quiz;
}

export async function submitQuiz(videoId: string, answers: { quizItemId: string; selectedAnswer: number }[]) {
  const { data } = await api.post<{ attempt: QuizAttempt }>(
    `/api/quizzes/${encodeURIComponent(videoId)}/submit`,
    { answers }
  );
  return data.attempt;
}

export async function getQuizAttempts(videoId: string) {
  const { data } = await api.get<{ attempts: QuizAttempt[] }>(
    `/api/quizzes/${encodeURIComponent(videoId)}/attempts`
  );
  return data.attempts;
}

// ── Notes ──

export interface Note {
  id: string;
  userId: string;
  videoId: string;
  courseId: string;
  content: string;
  timestamp: number;
  createdAt: string;
}

export async function createNote(videoId: string, courseId: string, content: string, timestamp: number) {
  const { data } = await api.post<{ note: Note }>('/api/notes', {
    videoId,
    courseId,
    content,
    timestamp,
  });
  return data.note;
}

export async function getNotesByVideo(videoId: string) {
  const { data } = await api.get<{ notes: Note[] }>(`/api/notes/video/${encodeURIComponent(videoId)}`);
  return data.notes;
}

export async function getNotesByCourse(courseId: string) {
  const { data } = await api.get<{ notes: Note[] }>(`/api/notes/course/${courseId}`);
  return data.notes;
}

export async function updateNote(noteId: string, updates: { content?: string; timestamp?: number }) {
  const { data } = await api.patch<{ note: Note }>(`/api/notes/${noteId}`, updates);
  return data.note;
}

export async function deleteNote(noteId: string) {
  await api.delete(`/api/notes/${noteId}`);
}

// ── Bookmarks ──

export interface Bookmark {
  id: string;
  userId: string;
  videoId: string;
  courseId: string;
  timestamp: number;
  label: string;
  createdAt: string;
}

export async function createBookmark(videoId: string, courseId: string, timestamp: number, label: string) {
  const { data } = await api.post<{ bookmark: Bookmark }>('/api/bookmarks', {
    videoId,
    courseId,
    timestamp,
    label,
  });
  return data.bookmark;
}

export async function getAllBookmarks() {
  const { data } = await api.get<{ bookmarks: Bookmark[] }>('/api/bookmarks');
  return data.bookmarks;
}

export async function getBookmarksByVideo(videoId: string) {
  const { data } = await api.get<{ bookmarks: Bookmark[] }>(
    `/api/bookmarks/video/${encodeURIComponent(videoId)}`
  );
  return data.bookmarks;
}

export async function updateBookmark(bookmarkId: string, updates: { timestamp?: number; label?: string }) {
  const { data } = await api.patch<{ bookmark: Bookmark }>(`/api/bookmarks/${bookmarkId}`, updates);
  return data.bookmark;
}

export async function deleteBookmark(bookmarkId: string) {
  await api.delete(`/api/bookmarks/${bookmarkId}`);
}
