# LMS Bits – MVP

Learning Management System MVP: video upload (Cloudinary), playback, and a simple UI. Aligned with the Phase 1 document (BITS Pilani – Group 64).

## Structure

```
lms-bits/
├── backend/          # Node.js + Express + Cloudinary
│   ├── src/
│   │   ├── config/   # env, Cloudinary config
│   │   ├── controllers/
│   │   ├── middleware/  # multer upload
│   │   ├── routes/
│   │   ├── services/ # Cloudinary upload/list/delete
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── frontend/         # React + Vite + TypeScript
│   ├── src/
│   │   ├── api/      # axios client
│   │   ├── components/
│   │   ├── pages/
│   │   └── types/
│   └── package.json
└── README.md
```

## Backend

- **Stack:** Node.js, Express, Cloudinary, Multer.
- **Endpoints:**
  - **Auth:** `POST /api/auth/register` (body: email, password, name?, role?: `student`|`instructor`), `POST /api/auth/login`, `GET /api/auth/me` (JWT).
  - **Courses:** `GET /api/courses`, `GET /api/courses/:id` (course + videos + enrolled), `POST /api/courses` (instructor), `POST /api/courses/:id/enroll` (student), `POST /api/courses/:id/videos` (instructor, multipart).
  - **Enrollments:** `GET /api/enrollments/my-courses` (my enrolled courses).
  - **Videos (legacy):** `POST /api/videos/upload`, `GET /api/videos`, `DELETE /api/videos/:publicId`.
  - `GET /api/health` – health check.

### Setup

1. Install and configure env:

   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```

2. In [Cloudinary Console](https://cloudinary.com/console), copy **Cloud name**, **API Key**, **API Secret** into `.env`:

   ```env
   PORT=4000
   JWT_SECRET=your-jwt-secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   FRONTEND_URL=http://localhost:5173
   ```

3. Run:

   ```bash
   npm run dev
   ```

   Server runs at `http://localhost:4000`. Uploads are stored in Cloudinary under folder `lms-bits/videos`.

## Frontend

- **Stack:** React 19, Vite 7, TypeScript, React Router, Axios.
- **Roles:** **Student** and **Instructor (Admin)**. On sign up, choose “Student” or “Instructor (Admin)”.
- **Student:** Browse Courses → open a course → Enroll → see **Course content** (videos). **My Courses** lists enrolled courses; open one to view and play videos.
- **Instructor:** **My Courses** lists courses you teach; **Create Course** to add a new course. Open a course to **Add video** (upload to Cloudinary) and manage content. Students see these courses under Browse Courses.
- **Pages:** Home, Browse Courses, My Courses, Course detail (content + enroll / add video), Course video player, Login, Register. Header shows role (student/instructor), Login/Sign up or name + Logout.

### Setup

1. Install and run:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. Frontend runs at `http://localhost:5173`. In dev, Vite proxies `/api` to `http://localhost:4000`, so no `VITE_API_URL` is needed. For production, set `VITE_API_URL` to your backend URL and build with `npm run build`.

## Quick run

- Terminal 1: `cd backend && npm install && npm run dev`
- Terminal 2: `cd frontend && npm install && npm run dev`
- Open `http://localhost:5173` → **Sign up** (choose Student or Instructor) → **Login**.

- **As Instructor:** **Create Course** → open the course → **Add video** (upload). Course appears under **Browse Courses**.
- **As Student:** **Browse Courses** → open a course → **Enroll in this course** → **Course content** lists videos; click to play. **My Courses** shows your enrolled courses and their content.

Videos are stored in Cloudinary and streamed in the frontend.
