# AD-SarwarGhauriDavid-2627 - Capstone Project Cursusbeheer

Volledige full-stack toepassing voor cursusbeheer en inschrijvingen (ASP.NET Core Web API back-end + React front-end), 100% ontwikkeld volgens de richtlijnen en patronen van Les 1 t/m Les 9.

## Architectuur & Lagen (Les 5)
- **Controllers** (`Controllers/`): Dunne HTTP-laag, handelt routes, HTTP-statuscodes en DTO's af.
  - `CoursesController`: CRUD voor cursussen (`/courses`).
  - `EnrollmentsController`: CRUD voor inschrijvingen (`/courses/{courseId}/enrollments`).
  - `AuthController`: Registreren en inloggen (`/auth/register`, `/auth/login`).
- **Services** (`Services/`): Businesslogica en DTO-mapping. Entiteiten komen nooit buiten de services.
  - `CourseService`: Valideert unieke cursusnamen, weigert inschrijvingen op volle cursussen (`409 Conflict`) en voorkomt dubbele inschrijvingen voor dezelfde deelnemer op dezelfde cursus (`409 Conflict`, hoofdletterongevoelig en getrimd).
  - `AuthService`: Wachtwoord-hashing met `PasswordHasher<User>` en JWT-tokengeneratie.
- **DTO's & Mapping** (`Dtos/`): Handmatige extension-method mappings (`CourseMappings`, `EnrollmentMappings`), inclusief `EnrollmentCount` in `CourseDto` en `EnrollmentResult` (`Success`, `NotFound`, `CourseFull`, `AlreadyEnrolled`) voor een nette statusafhandeling.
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
Gebruik de `.http`-testbestanden in Visual Studio of VS Code REST Client (allemaal voorzien van automatische JWT `@token`-koppeling na de login-stap):
- `courses.http`: Testen van de volledige cursus-CRUD (`200`, `201`, `204`, `400`, `401`, `404` en `409` bij dubbele cursusnaam) inclusief `enrollmentCount`.
- `auth.http`: Testen van registratie, login, JWT-authenticatie en beveiligde endpoints.
- `enrollments.http`: Testen van inschrijvingen en beide `409 Conflict`-businessregels (volle cursus én dubbele inschrijving).

## Front-end (React + Vite + Tailwind — Les 7 t/m Les 9)
De front-end staat in de map `frontend/` en praat met de Web API (met CORS geconfigureerd in `Program.cs` voor `http://localhost:5173`):
- `src/api.js`: Gecentraliseerde `fetch`-calls naar `http://localhost:5191` (`getCourses`, `getCourse`, `getEnrollments`, `registerUser`, `loginUser`, `addEnrollment`, `createCourse`, `updateCourse`, `deleteEnrollment`, `deleteCourse`) met `response.ok`-controle, `Bearer`-token bij beveiligde calls en duidelijke foutmeldingen voor `401`, `404` en `409` (in `addEnrollment` wordt via `ProblemDetails` onderscheid gemaakt tussen een volle cursus en een dubbele inschrijving).
- `src/AuthContext.jsx`: Context (`AuthProvider`, `useAuth`) die `token`, `username` en `isLoggedIn` bewaart in `localStorage` en deelt zonder prop drilling.
- `src/main.jsx` & `src/App.jsx`: `BrowserRouter` en `AuthProvider` rond de app, met routes `/`, `/courses/:id`, `/enrollments`, `/login`, `/register`, de beveiligde routes `/courses/new`, `/courses/:id/edit` en `/enrollments/new`, en `*`.
- `src/Header.jsx`, `src/NavBar.jsx` & `src/Footer.jsx`: Responsive zwevende navigatiebalk (past zich aan aan de inlogstatus) met een mobiel hamburger-menu (`useState`), koptekst en voettekst.
- `src/ProtectedRoute.jsx`: Stuurt niet-ingelogde gebruikers door naar `/login` met `<Navigate replace />`.
- `src/CourseListPage.jsx`: Haalt cursussen op via `useEffect` (`[]`), toont laad-, fout-, lege- en data-toestand, en combineert zoekbalk, sortering (startdatum oplopend/aflopend en naam A–Z), `LevelFilter` en de checkbox *"Alleen met vrije plaatsen"* als afgeleide data.
- `src/CourseDetailPage.jsx`: Haalt één cursus met inschrijvingen op via `useParams` en `useEffect` (`[id]`), toont vrije plaatsen, bezettingsbalk en volzet-status, biedt ingelogde gebruikers de knoppen *Cursus bewerken* (`/courses/:id/edit`) en *Cursus verwijderen* én verwijderen van inschrijvingen, en navigeert terug via `useNavigate`.
- `src/EnrollmentsPage.jsx`: Haalt alle inschrijvingen op en laat ingelogde gebruikers ze verwijderen.
- `src/AddCoursePage.jsx` & `src/EditCoursePage.jsx`: Beveiligde controlled formulieren om een nieuwe cursus toe te voegen of een bestaande cursus te bewerken met client-side validatie volgens `CourseInputDto`.
- `src/NewEnrollmentPage.jsx`: Beveiligd controlled formulier om een deelnemer in te schrijven met client-side validatie en duidelijke `409 Conflict`-melding bij een volle cursus of dubbele inschrijving.
- `src/LoginPage.jsx` & `src/RegisterPage.jsx`: Controlled formulieren voor inloggen en registreren (wachtwoord min. 6 tekens).
- `src/levels.js`, `src/LevelFilter.jsx` & `src/LevelBadge.jsx`: Gedeelde niveaulijst (`Beginner`, `Intermediate`, `Advanced`), filterpills en badge met kleurcodering.
- `src/CourseList.jsx`, `src/CourseCard.jsx`, `src/EnrollmentList.jsx`, `src/EnrollmentCard.jsx` & `src/NotFoundPage.jsx`: Herbruikbare componenten met `.map()`, unieke `key`-props, `{enrollmentCount} / {capacity}` met aantal vrije plaatsen en *Volzet*-badge op `CourseCard`, bewaarfunctie, `Verwijder`-knop voor ingelogde gebruikers en 404-pagina.
- `src/index.css` & `public/academy-bg.jpg`: Tailwind v4 opmaak met warme academy-stijl, responsive layout voor mobiel/tablet/desktop en lokale achtergrondfoto.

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

### Testaccount
- **Gebruikersnaam:** `admin`
- **Wachtwoord:** `Admin123!`

Je kan ook zelf een nieuw account aanmaken via `/register`.
