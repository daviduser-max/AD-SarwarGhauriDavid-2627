import { Routes, Route } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import CourseListPage from "./CourseListPage";
import CourseDetailPage from "./CourseDetailPage";
import EnrollmentsPage from "./EnrollmentsPage";
import NewEnrollmentPage from "./NewEnrollmentPage";
import AddCoursePage from "./AddCoursePage";
import EditCoursePage from "./EditCoursePage";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import ProtectedRoute from "./ProtectedRoute";
import NotFoundPage from "./NotFoundPage";

function App() {
  return (
    <div className="min-h-screen bg-academy-canvas text-stone-900 antialiased flex flex-col">
      <Header />
      <main className="max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8 flex-1">
        <Routes>
          <Route path="/" element={<CourseListPage />} />
          <Route
            path="/courses/:id/edit"
            element={
              <ProtectedRoute>
                <EditCoursePage />
              </ProtectedRoute>
            }
          />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route path="/enrollments" element={<EnrollmentsPage />} />
          <Route
            path="/courses/new"
            element={
              <ProtectedRoute>
                <AddCoursePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/enrollments/new"
            element={
              <ProtectedRoute>
                <NewEnrollmentPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
