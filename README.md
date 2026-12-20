# AD-SarwarGhauriDavid-2627 - Capstone Project Cursusbeheer

Web API back-end voor cursusbeheer en inschrijvingen, 100% ontwikkeld volgens de richtlijnen en patronen van Les 1 t/m Les 6.

## Architectuur & Lagen (Les 5)
- **Controllers** (`Controllers/`): Dunne HTTP-laag, handelt routes, HTTP-statuscodes en DTO's af.
  - `CoursesController`: CRUD voor cursussen (`/courses`).
  - `EnrollmentsController`: CRUD voor inschrijvingen (`/courses/{courseId}/enrollments`).
  - `AuthController`: Registreren en inloggen (`/auth/register`, `/auth/login`).
- **Services** (`Services/`): Businesslogica en DTO-mapping. Entiteiten komen nooit buiten de services.
  - `CourseService`: Valideert unieke cursusnamen en weigert inschrijvingen op volle cursussen (409 Conflict).
  - `AuthService`: Wachtwoord-hashing met `PasswordHasher<User>` en JWT-tokengeneratie.
- **Repositories** (`Repositories/`): EF Core datatoegang met `AppDbContext`.
  - `CourseRepository`: Async CRUD met `Include`, `ToListAsync`, `FirstOrDefaultAsync`, `AnyAsync`.
  - `UserRepository`: Ophalen en toevoegen van gebruikers.
- **Data & Seeding** (`Data/`):
  - `AppDbContext`: SQLite context via DI.
  - `DbInitializer`: Vult de startcursussen, inschrijvingen en standaard admin-gebruiker bij opstarten via een DI-scope.

## Authenticatie & Autorisatie (Les 6)
- JWT (JSON Web Token) beveiliging met HMAC-SHA256.
- `GET /courses` en `GET /courses/{id}/enrollments` zijn publiek toegankelijk.
- Beheeracties (`POST`, `PUT`, `DELETE`) zijn beveiligd met `[Authorize]`.

## Testen
Gebruik de `.http`-testbestanden in Visual Studio of VS Code REST Client:
- `courses.http`: Testen van alle cursus CRUD acties.
- `auth.http`: Testen van registratie, login en JWT-authenticatie.
- `enrollments.http`: Testen van inschrijvingen en de businessregel voor volle cursussen (409 Conflict).

## Front-end (React + Vite + Tailwind — Les 7 & Les 8)
De front-end staat in de map `frontend/` en haalt zijn data op uit de Web API (met CORS geconfigureerd in `Program.cs` voor `http://localhost:5173`):
- `src/api.js`: Gecentraliseerde `fetch`-calls naar `http://localhost:5191` (`getCourses`, `getCourse`, `getEnrollments`) met `response.ok`-controle.
- `src/main.jsx` & `src/App.jsx`: Routing via `react-router` (`BrowserRouter`, `Routes`, `Route`) met `/` (`CourseListPage`), `/courses/:id` (`CourseDetailPage`), `/enrollments` (`EnrollmentsPage`) en `*` (`NotFoundPage`).
- `src/Header.jsx` & `src/Footer.jsx`: Navigatiebalk met `Link`-componenten en voettekst.
- `src/CourseListPage.jsx`: Haalt cursussen op via `useEffect` (`[]`), toont laad-, fout-, lege- en data-toestand, bewaart `selectedLevel` in state en berekent `visibleCourses` als afgeleide data.
- `src/CourseDetailPage.jsx`: Haalt één cursus met inschrijvingen op via `useParams` en `useEffect` (`[id]`), toont vrije plaatsen / volzet-status en navigeert terug via `useNavigate`.
- `src/EnrollmentsPage.jsx`: Haalt de inschrijvingen van alle cursussen op en toont ze in `EnrollmentList`.
- `src/LevelFilter.jsx`: Toont filterknoppen per cursusniveau (`Beginner`, `Intermediate`, `Advanced`) en `"Alle"`.
- `src/CourseList.jsx`: Rendert een array van cursussen met `.map()` en unieke `key={course.id}` (en toont een melding bij een lege lijst).
- `src/CourseCard.jsx`: Toont één cursus (`name`, `level`, `startDate`, `capacity`) via props met link naar `/courses/:id`, gebruikt `LevelBadge`, en bevat `useState` om een cursus als bewaard te markeren.
- `src/LevelBadge.jsx`: Toont het niveau-label van een cursus (`level`) met kleurcodering.
- `src/EnrollmentList.jsx`: Rendert een array van inschrijvingen met `.map()` en unieke `key={enrollment.id}`.
- `src/EnrollmentCard.jsx`: Toont één inschrijving (`participantName`, link naar cursus, `enrolledAt`) via props.
- `src/NotFoundPage.jsx`: Netjes 404-scherm met link terug naar het overzicht.

### Applicatie lokaal starten
1. Start de back-end in de hoofdmap:
```bash
dotnet run --launch-profile http
```
De API draait op `http://localhost:5191`.

2. Start de front-end in `frontend/`:
```bash
cd frontend
npm install
npm run dev
```
De applicatie draait daarna op `http://localhost:5173`.
