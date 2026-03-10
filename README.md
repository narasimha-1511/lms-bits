# SkillNest – Learning Management System

A modern, full-stack Learning Management System with interactive in-video quizzes, timestamped notes, smart bookmarks, and a professional dashboard UI.

**Group 64** | BITS Pilani | Software Engineering / Full-Stack Development

**Students:** YNVSDL Sanjana (2023EBCS671), S L Narasimha (2023EBCS620)
**Supervisor:** Prof. Swapnil Saurav

---

## Features

- **Role-based Authentication** – JWT-based auth with Student and Instructor roles
- **Course Management** – Create, browse, enroll, and manage courses
- **Video Hosting** – Upload videos via Cloudinary with CDN delivery
- **Timed Quizzes** – In-video quiz overlay that auto-pauses at configured timestamps
- **Lecture Notes** – Timestamped note-taking with click-to-jump navigation
- **Smart Bookmarks** – Save and label key moments for quick revision
- **Dashboard UI** – Light theme with dark sidebar, pastel accent cards, responsive layout
- **Seed Data** – Pre-populated demo data for testing

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite 7, React Router 7, Axios |
| Backend | Node.js, Express 4, Mongoose 9 |
| Database | MongoDB Atlas |
| Video Storage | Cloudinary |
| Auth | JWT + bcryptjs |

## Project Structure

```
lms-bits/
├── backend/
│   ├── src/
│   │   ├── config/          # env, database, cloudinary
│   │   ├── middleware/       # auth (JWT), upload (multer)
│   │   ├── models/           # User, Course, Enrollment, VideoRecord,
│   │   │                     # Quiz, QuizAttempt, Note, Bookmark
│   │   ├── services/         # Business logic for each model
│   │   ├── controllers/      # Request handlers
│   │   ├── routes/           # API route definitions
│   │   ├── app.js            # Express app setup
│   │   ├── server.js         # Entry point
│   │   └── seed.js           # Database seeder
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/client.ts     # Axios client + all API functions & types
│   │   ├── context/          # AuthContext (JWT state management)
│   │   ├── components/       # Sidebar, TopBar, Layout, QuizOverlay,
│   │   │                     # NotesPanel, BookmarkPanel, ProtectedRoute
│   │   ├── pages/            # Home, Login, Register, BrowseCourses,
│   │   │                     # CourseDetail, CourseVideoPlayer, MyCourses,
│   │   │                     # CreateCourse, QuizEditor, Bookmarks
│   │   ├── App.tsx
│   │   ├── App.css           # Component styles
│   │   └── index.css         # Design system (CSS variables)
│   ├── index.html
│   └── package.json
├── DOCUMENT.md               # Phase 3 submission document
└── README.md
```

## API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register (email, password, name, role) |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Current user info |

### Courses
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/courses` | No | List all courses |
| GET | `/api/courses/:id` | Optional | Course detail + videos + enrollment status |
| POST | `/api/courses` | Instructor | Create course |
| PATCH | `/api/courses/:id` | Owner | Update course |
| DELETE | `/api/courses/:id` | Owner | Delete course |
| POST | `/api/courses/:id/enroll` | Yes | Enroll in course |
| POST | `/api/courses/:id/videos` | Owner | Upload video (multipart) |

### Quizzes
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| PUT | `/api/quizzes/:videoId` | Instructor | Create/update quiz for video |
| GET | `/api/quizzes/:videoId` | Yes | Get quiz (answers hidden for students) |
| POST | `/api/quizzes/:videoId/submit` | Yes | Submit answers, get score |
| GET | `/api/quizzes/:videoId/attempts` | Yes | My quiz attempts |

### Notes
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/notes` | Yes | Create note |
| GET | `/api/notes/video/:videoId` | Yes | Notes for a video |
| GET | `/api/notes/course/:courseId` | Yes | Notes for a course |
| PATCH | `/api/notes/:noteId` | Yes | Update note |
| DELETE | `/api/notes/:noteId` | Yes | Delete note |

### Bookmarks
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/bookmarks` | Yes | Create bookmark |
| GET | `/api/bookmarks` | Yes | All my bookmarks |
| GET | `/api/bookmarks/video/:videoId` | Yes | Bookmarks for a video |
| PATCH | `/api/bookmarks/:bookmarkId` | Yes | Update bookmark |
| DELETE | `/api/bookmarks/:bookmarkId` | Yes | Delete bookmark |

## Setup & Run

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account

### 1. Backend

```bash
cd backend
npm install
```

Create `.env`:
```env
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/skillnest?retryWrites=true&w=majority
JWT_SECRET=your-secret-key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

Start the server:
```bash
NODE_OPTIONS="--tls-min-v1.0" npm run dev
```

### 2. Seed Data (optional)

```bash
NODE_OPTIONS="--tls-min-v1.0" node src/seed.js
```

This creates demo accounts (password: `password123`):
| Role | Email |
|------|-------|
| Instructor | instructor@skillnest.com |
| Instructor | prof@skillnest.com |
| Student | student@skillnest.com |
| Student | learner@skillnest.com |

Plus 5 courses, 7 videos, and 12 quiz questions.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

Vite proxies `/api` to `http://localhost:4000` in development.

## Usage

### As Instructor
1. Register/login with instructor role
2. **Create Course** from sidebar
3. Open course → **Add video** (uploads to Cloudinary)
4. Click **Edit Quiz** next to a video → add timed questions

### As Student
1. Register/login with student role
2. **Browse Courses** → open a course → **Enroll**
3. Play videos → quizzes pop up at configured timestamps
4. Use **Notes** tab to take timestamped notes
5. Use **Bookmarks** tab to save key moments
6. View **Quiz Results** tab for score history
7. Visit **Bookmarks** page (sidebar) for all saved bookmarks

## Demo

[Demo video link - coming soon]

## License

MIT
