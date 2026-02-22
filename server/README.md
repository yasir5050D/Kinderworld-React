# Kinderworld Server (Simple Single Project)

## Architecture

Single executable project: `Kinderworld.API`

Folder layout inside `Kinderworld.API`:

- `Controllers`: API endpoints
- `Data`: `AppDbContext` and seed logic
- `Models`: entity models
- `DTOs`: request/response DTOs
- `Repositories`: data-access layer
- `Services`: business logic + auth + file storage

## Tech Stack

- ASP.NET Core Web API (.NET 9)
- EF Core Code-First
- SQL Server (`YasirCogveel\\SQLEXPRESS`)
- JWT Bearer authentication
- Swagger UI (OpenAPI docs)

## Image Upload Storage

Uploaded files are saved module-wise in:

- `Kinderworld.API/wwwroot/uploads/gallery`
- `Kinderworld.API/wwwroot/uploads/staff`

The URL (for example `/uploads/gallery/abc123.jpg`) is stored in database fields:

- `GalleryItems.MediaUrl`
- `StaffMembers.PhotoUrl`

## Admin Authentication

- Login endpoint: `POST /api/auth/login`
- Protected endpoints:
  - `/api/admin/gallery`
  - `/api/admin/staff`
  - `/api/admin/notifications`
- Default seeded admin user (first run, configurable in `appsettings.json`):
  - Username: `admin`
  - Password: `Admin@123`

## Run

From repository root:

```bash
dotnet run --project server/Kinderworld.API/Kinderworld.API.csproj
```

API base URL defaults to `http://localhost:5132`.

Database connection is configured in:

- `server/Kinderworld.API/appsettings.json`
- `server/Kinderworld.API/appsettings.Development.json`

## Swagger

- Swagger UI: `http://localhost:5132/swagger`
- OpenAPI JSON: `http://localhost:5132/swagger/v1/swagger.json`

Use secured admin endpoints in Swagger:

1. Run `POST /api/auth/login` with admin credentials.
2. Copy the returned JWT token.
3. Click `Authorize` in Swagger UI.
4. Enter: `Bearer <token>`
