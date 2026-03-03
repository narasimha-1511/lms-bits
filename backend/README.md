# LMS Backend

Express API with Cloudinary for video upload and storage.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and set Cloudinary credentials (see [Cloudinary Console](https://cloudinary.com/console)).
3. `npm run dev` — server runs on port 4000.

## API

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/videos/upload` | Upload video (multipart: `video` file, optional `title`) |
| GET | `/api/videos` | List all videos |
| DELETE | `/api/videos/:publicId` | Delete video (use encoded `publicId`) |

Videos are stored in Cloudinary under folder `lms-bits/videos`.
