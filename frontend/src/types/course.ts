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
