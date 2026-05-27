// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import { Layout } from './components/Layout';
// import { ProtectedRoute } from './components/ProtectedRoute';
// import { Home } from './pages/Home';
// import { BrowseCourses } from './pages/BrowseCourses';
// import { CourseDetail } from './pages/CourseDetail';
// import { MyCourses } from './pages/MyCourses';
// import { CreateCourse } from './pages/CreateCourse';
// import { CourseVideoPlayer } from './pages/CourseVideoPlayer';
// import { QuizEditor } from './pages/QuizEditor';
// import { Bookmarks } from './pages/Bookmarks';
// import { Login } from './pages/Login';
// import { Register } from './pages/Register';
// import './App.css';

function App() {
  return (
    <iframe
      src="https://edu-portal-613.emergent.host/"
      style={{ width: '100vw', height: '100vh', border: 'none', display: 'block' }}
      title="App"
    />
  );
}

// function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <Routes>
//           <Route path="/" element={<Layout />}>
//             <Route index element={<Home />} />
//             <Route path="courses" element={<BrowseCourses />} />
//             <Route path="courses/new" element={<ProtectedRoute><CreateCourse /></ProtectedRoute>} />
//             <Route path="courses/:id" element={<CourseDetail />} />
//             <Route path="courses/:courseId/play/:publicId" element={<CourseVideoPlayer />} />
//             <Route path="courses/:courseId/videos/:videoId/quiz-editor" element={<ProtectedRoute><QuizEditor /></ProtectedRoute>} />
//             <Route path="my-courses" element={<ProtectedRoute><MyCourses /></ProtectedRoute>} />
//             <Route path="bookmarks" element={<ProtectedRoute><Bookmarks /></ProtectedRoute>} />
//             <Route path="login" element={<Login />} />
//             <Route path="register" element={<Register />} />
//           </Route>
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }

export default App;
