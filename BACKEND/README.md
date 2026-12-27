# Linpack Club – Backend APIs (Attendance & Chatbot)

Backend REST APIs (Attendance Management System + Groq AI Chatbot) and temporary HTML testing interface for the **Linpack Club website**.

> **Note on Authentication:** This version intentionally leaves the attendance APIs open for local development and testing because the repository does not yet define a shared auth layer. Before deploying to production, integrate the club website's authentication and admin authorization middleware (e.g., NextAuth session validation or JWT).

---

## 1. Technology Stack

- **Runtime:** Node.js (CommonJS)
- **Framework:** Express.js 4
- **Database:** PostgreSQL
- **ORM:** Prisma ORM (`@prisma/client` + `prisma`)
- **AI Chatbot:** Groq SDK (`groq-sdk`) + optional SheetDB logging
- **CSV Upload & Parsing:** Multer + `csv-parser`
- **Temporary Testing UI:** Plain HTML, CSS, and vanilla JavaScript (served by Express from `BACKEND/public/`)

---

## 2. Folder Structure

```text
BACKEND/
  prisma/
    schema.prisma               # Student, Session, and Attendance database models
  public/
    index.html                  # Temporary testing frontend UI
    style.css                   # Clean, responsive styling for testing UI
    script.js                   # Connects testing UI directly to the Express APIs
  src/
    config/
      env.js                    # Loads .env.development / .env.production / .env
      knowledgeBase.js          # Linpack AI Chatbot knowledge base & rules
      prisma.js                 # Shared PrismaClient instance
    controllers/
      student.controller.js     # Student & CSV upload HTTP handlers
      session.controller.js     # Session HTTP handlers
      attendance.controller.js  # Attendance & report HTTP handlers
      chat.controller.js        # Groq AI Chatbot HTTP handler
    middleware/
      rateLimiter.js            # Sliding-window IP rate limiter (10 req/min)
      upload.middleware.js      # Multer CSV validation, size limit, disk storage
      error.middleware.js       # Centralized error & 404 handling (Prisma, Multer, AppError)
    routes/
      index.js                  # Combines /api routes + /api/health
      student.routes.js
      session.routes.js
      attendance.routes.js
      chat.routes.js            # Mounts POST /api/chat
    services/
      chatService.js            # Core chatbot validation, Groq, and logging logic
      sheetLogger.js            # SheetDB chat logger helper
      csv.service.js            # Isolated CSV parsing, validation, dedup, cleanup
      student.service.js        # Student DB operations
      session.service.js        # Session DB operations
      attendance.service.js     # Attendance marking, bulk tx, check-in/out, reports
    utils/
      appError.js               # Operational error class with HTTP status code
      asyncHandler.js           # Async route error wrapper
      csvFormats.js             # Extensible CSV column format registry
      validators.js             # Input validation helpers
    app.js                      # Express app setup
    server.js                   # HTTP server entry point & graceful shutdown
  uploads/                      # Temporary storage for CSV uploads (files deleted after processing)
  .env.example                  # Sample environment variables
  .gitignore
  package.json
  README.md
```

---

## 3. Prerequisites

- **Node.js** (v18+ recommended; verified with v24.21.0)
- **npm** (use `npm.cmd` / `npx.cmd` in Windows PowerShell if script execution policy blocks `npm.ps1`)
- **PostgreSQL** (v14+ recommended) running locally or accessible via connection string

---

## 4. Installation & Setup

### Step 1: Install Dependencies

```bash
cd BACKEND
npm install
```

*(Windows PowerShell if `.ps1` scripts are disabled: `npm.cmd install`)*

### Step 2: Set Up PostgreSQL

If PostgreSQL is not yet installed on Windows:

1. Download and install PostgreSQL from [postgresql.org/download/windows](https://www.postgresql.org/download/windows/) (or run `winget install PostgreSQL.PostgreSQL.16`).
2. Remember the password you set for the default `postgres` user (default port `5432`).
3. Create the database using `psql` or pgAdmin:

```sql
CREATE DATABASE linpack_attendance;
```

### Step 3: Configure Environment Variables

Copy `.env.development.example` to `.env.development` (for local development) or `.env.production.example` to `.env.production` (for production), or copy `.env.example` to `.env`:

```bash
# macOS / Linux / Git Bash
cp .env.development.example .env.development

# Windows PowerShell
Copy-Item .env.development.example .env.development
```

Edit `BACKEND/.env.development` (or `.env`) with your PostgreSQL password and `GROQ_API_KEY`:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/linpack_attendance?schema=public"
MAX_CSV_FILE_SIZE=5242880
CORS_ORIGIN=http://localhost:3000
GROQ_API_KEY="YOUR_GROQ_API_KEY"
SHEETDB_API_URL=
```

> **Security:** Never commit `.env`, `.env.development`, or `.env.production` to Git. All three are listed in `BACKEND/.gitignore`.

### Step 4: Generate Prisma Client & Run Migrations

```bash
# Generate Prisma Client from schema.prisma
npm run prisma:generate

# Create and apply database migration to your local PostgreSQL database
npm run prisma:migrate
```

*(Or directly: `npx prisma generate` and `npx prisma migrate dev --name init`)*

Optional: inspect your database visually in the browser:

```bash
npm run prisma:studio
```

---

## 5. Starting the Backend & Testing Frontend

```bash
# Development mode (auto-restarts on file changes with nodemon)
npm run dev

# Standard start
npm start
```

Once running:

- **Temporary Testing Frontend:** [http://localhost:5000/](http://localhost:5000/)
- **API Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

The testing interface lets you:
1. Upload a student CSV file and inspect imported rows and skipped-row warnings.
2. Create attendance sessions, mark individual or bulk Present/Absent attendance, and test check-in/check-out.
3. Search a student by registration number and view their attendance history and percentage.
4. Generate a session-wise attendance report with counts and percentage.

---

## 6. CSV Format Requirements

Upload a `.csv` file using `multipart/form-data` with field name **`file`**.

Required header row (default format):

```csv
registrationNumber,name,email
22BCE1001,Aarav Sharma,aarav.sharma@example.com
22BCE1002,Diya Verma,diya.verma@example.com
22BCE1003,Rohan Mehta,rohan.mehta@example.com
```

Validation & behavior:
- Empty files, missing headers, or header-only files return `400 Bad Request`.
- Rows with missing required values or invalid email syntax are skipped and returned under `data.invalidRows`.
- Duplicate `registrationNumber` values inside the same CSV file are skipped and returned under `data.duplicateInFile`.
- Re-uploading students who already exist in PostgreSQL will **not** create duplicates; existing rows are skipped and reported in `data.existingStudents`.
- Uploaded CSV files are automatically deleted from `BACKEND/uploads/` after processing (including when an error occurs).
- CSV format rules live in `src/utils/csvFormats.js`, decoupled from attendance logic so additional formats can be added later.

---

## 7. Database Schema Summary

Defined in `prisma/schema.prisma`:

- **`Student`** (`students`): `id`, `registrationNumber` (unique), `name`, `email`, `createdAt`, `updatedAt`
- **`Session`** (`sessions`): `id`, `sessionName`, `date` (`@db.Date`), `startTime` (`HH:MM`), `endTime` (`HH:MM`), `createdAt`
- **`Attendance`** (`attendance`): `id`, `studentId` (FK), `sessionId` (FK), `status` (`PRESENT` | `ABSENT`), `checkInTime` (nullable), `checkOutTime` (nullable), `createdAt`, `updatedAt`

Constraints:
- `@@unique([studentId, sessionId])` prevents duplicate attendance records for the same student in the same session.
- `onDelete: Restrict` on both foreign keys prevents accidental deletion of a student or session from wiping attendance history.

---

## 8. API Endpoints

Base URL: `http://localhost:5000/api`

All responses follow a consistent JSON structure:

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

### Health

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Check if the Express server is running |

### Students

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/students/upload` | Upload CSV (`multipart/form-data`, field `file`), validate, import without duplicates, return JSON |
| `GET` | `/api/students` | Fetch all students (optional `?registrationNumber=` or `?search=`) |
| `GET` | `/api/students/reg/:registrationNumber` | Fetch a single student by registration number |
| `GET` | `/api/students/:id` | Fetch a single student by numeric ID |

**Example – Upload CSV:**
```bash
curl -X POST http://localhost:5000/api/students/upload \
  -F "file=@students.csv"
```

### Sessions

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/sessions` | Create a new attendance session |
| `GET` | `/api/sessions` | Retrieve all sessions (includes attendance count) |
| `GET` | `/api/sessions/:id` | Retrieve a single session by ID |

**Example – Create Session:**
```bash
curl -X POST http://localhost:5000/api/sessions \
  -H "Content-Type: application/json" \
  -d '{
    "sessionName": "DSA Workshop #1",
    "date": "2026-12-28",
    "startTime": "10:00",
    "endTime": "12:00"
  }'
```

### Attendance

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/attendance/mark` | Mark a student `PRESENT` or `ABSENT` (or update an existing record) |
| `POST` | `/api/attendance/bulk` | Mark multiple students for a session in a single transaction |
| `POST` | `/api/attendance/check-in` | Record student check-in time (blocks duplicate check-ins with `409`) |
| `POST` | `/api/attendance/check-out` | Record student check-out time (blocks check-out before check-in with `400`) |
| `GET` | `/api/attendance/student/:id` | Complete attendance history + summary for a student ID |
| `GET` | `/api/attendance/student/reg/:registrationNumber` | Complete attendance history + summary by registration number |
| `GET` | `/api/attendance/session/:id` | All attendance records for a given session |
| `GET` | `/api/attendance/report/:id` | Session-wise report (total students, present, absent, unmarked, percentage) |

**Example – Mark Individual Attendance:**
```bash
curl -X POST http://localhost:5000/api/attendance/mark \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": 1,
    "sessionId": 1,
    "status": "PRESENT"
  }'
```

**Example – Bulk Attendance Marking:**
```bash
curl -X POST http://localhost:5000/api/attendance/bulk \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": 1,
    "records": [
      { "studentId": 1, "status": "PRESENT" },
      { "studentId": 2, "status": "ABSENT" }
    ]
  }'
```

**Example – Check-In & Check-Out:**
```bash
# Check-in (checkInTime is optional; defaults to current server time)
curl -X POST http://localhost:5000/api/attendance/check-in \
  -H "Content-Type: application/json" \
  -d '{ "studentId": 1, "sessionId": 1 }'

# Check-out (checkOutTime is optional; defaults to current server time)
curl -X POST http://localhost:5000/api/attendance/check-out \
  -H "Content-Type: application/json" \
  -d '{ "studentId": 1, "sessionId": 1 }'
```

---

### Chatbot

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/chat` | Send a user message (with optional `sessionId` and `history`) to the Groq AI Linpack Assistant |

**Example – Chatbot Query:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{ "message": "About LINPACK Club" }'
```

---

## 9. Production Checklist (Before Deployment)

- [ ] Integrate authentication & role-based admin authorization (NextAuth / JWT).
- [ ] Restrict `CORS_ORIGIN` to the deployed Linpack Club frontend origin.
- [ ] Use strong managed PostgreSQL credentials and SSL connection string.
- [ ] Remove or protect the temporary testing interface in `BACKEND/public/`.
- [ ] Add automated integration tests against a dedicated test PostgreSQL database.
