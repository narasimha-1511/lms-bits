export interface Video {
  publicId: string;
  url: string;
  duration?: number;
  createdAt?: string;
  title?: string;
}

export interface UploadResponse {
  message: string;
  video: {
    url: string;
    publicId: string;
    duration?: number;
    title: string;
  };
}

export interface ListVideosResponse {
  videos: Video[];
}
