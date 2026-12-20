const API_URL = "http://localhost:5191";

export async function getCourses() {
  const response = await fetch(`${API_URL}/courses`);
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
  return response.json();
}

export async function getCourse(id) {
  const response = await fetch(`${API_URL}/courses/${id}`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
  return response.json();
}

export async function getEnrollments(courseId) {
  const response = await fetch(`${API_URL}/courses/${courseId}/enrollments`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
  return response.json();
}
