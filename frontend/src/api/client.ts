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
