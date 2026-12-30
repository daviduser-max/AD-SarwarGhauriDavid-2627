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
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="max-w-4xl w-full mx-auto p-6 flex-1">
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
