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

export async function registerUser(username, password) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (response.status === 409) {
    throw new Error("Deze gebruikersnaam bestaat al.");
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
}

export async function loginUser(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (response.status === 401) {
    throw new Error("Ongeldige gebruikersnaam of wachtwoord.");
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
  const data = await response.json();
  return data.token;
}

export async function addEnrollment(courseId, participantName, token) {
  const response = await fetch(`${API_URL}/courses/${courseId}/enrollments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ participantName }),
  });
  if (response.status === 401) {
    throw new Error("Je bent niet meer ingelogd. Log opnieuw in.");
  }
  if (response.status === 404) {
    throw new Error("Deze cursus bestaat niet.");
  }
  if (response.status === 409) {
    let title = "";
    try {
      const problem = await response.json();
      title = problem.title ?? "";
    } catch {
      // Fallback if response body is not JSON
    }
    if (title.includes("already enrolled")) {
      throw new Error("Deze deelnemer is al ingeschreven voor deze cursus.");
    }
    throw new Error("Deze cursus is volzet.");
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
  return response.json();
}

export async function createCourse(course, token) {
  const response = await fetch(`${API_URL}/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(course),
  });
  if (response.status === 401) {
    throw new Error("Je bent niet meer ingelogd. Log opnieuw in.");
  }
  if (response.status === 409) {
    throw new Error("Er bestaat al een cursus met deze naam.");
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
  return response.json();
}

export async function deleteEnrollment(courseId, enrollmentId, token) {
  const response = await fetch(
    `${API_URL}/courses/${courseId}/enrollments/${enrollmentId}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (response.status === 401) {
    throw new Error("Je bent niet meer ingelogd. Log opnieuw in.");
  }
  if (response.status === 404) {
    throw new Error("Deze inschrijving bestaat niet meer.");
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
}

export async function deleteCourse(id, token) {
  const response = await fetch(`${API_URL}/courses/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 401) {
    throw new Error("Je bent niet meer ingelogd. Log opnieuw in.");
  }
  if (response.status === 404) {
    throw new Error("Deze cursus bestaat niet meer.");
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
}

export async function updateCourse(id, course, token) {
  const response = await fetch(`${API_URL}/courses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(course),
  });
  if (response.status === 401) {
    throw new Error("Je bent niet meer ingelogd. Log opnieuw in.");
  }
  if (response.status === 404) {
    throw new Error("Deze cursus bestaat niet meer.");
  }
  if (!response.ok) {
    throw new Error(`Serverfout: ${response.status}`);
  }
}
