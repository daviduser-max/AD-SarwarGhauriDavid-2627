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

## Front-end (React + Vite + Tailwind — Les 7)
De front-end staat in de map `frontend/` en is opgezet volgens Les 7 (componenten en props met Tailwind CSS):
- `src/Header.jsx`: Toont de titel en ondertitel van de applicatie.
- `src/CourseList.jsx`: Toont de lijst met cursussen via `CourseCard`-componenten.
- `src/CourseCard.jsx`: Toont één cursus (`name`, `level`, `startDate`, `capacity`) via props en gebruikt `LevelBadge`.
- `src/LevelBadge.jsx`: Toont het niveau-label van een cursus (`level`) als apart herbruikbaar component.
- `src/EnrollmentList.jsx`: Toont de lijst met inschrijvingen via `EnrollmentCard`-componenten.
- `src/EnrollmentCard.jsx`: Toont één inschrijving (`participantName`, `courseName`, `enrolledAt`) via props.
- `src/Footer.jsx`: Toont de voettekst van de applicatie.
- `src/App.jsx`: Stelt `Header`, `CourseList`, `EnrollmentList` en `Footer` samen tot het startscherm.

### Front-end lokaal starten
```bash
cd frontend
npm install
npm run dev
```
De applicatie draait daarna standaard op `http://localhost:5173`.
