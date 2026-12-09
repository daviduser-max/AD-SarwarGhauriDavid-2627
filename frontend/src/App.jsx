import Header from "./Header";
import CourseList from "./CourseList";
import Footer from "./Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="max-w-4xl w-full mx-auto p-6 flex-1">
        <CourseList />
      </main>
      <Footer />
    </div>
  );
}

export default App;
