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
