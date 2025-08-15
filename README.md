## Setup Instructions

### 1. Database
- Install PostgreSQL and create a database (e.g., `amrutam`).
- Run the SQL in `backend/schema.sql` to create tables.

### 2. Backend
```
cd backend
npm install
npm start
```
- The backend runs on `http://localhost:5000`.
- Configure DB credentials in `.env` if needed.

### 3. Frontend
```
cd frontend
npm install
npm start
```
- The frontend runs on `http://localhost:3000`.

## Usage
- Register/login as user, doctor, or admin.
- Discover doctors, book slots, confirm with OTP, view/manage appointments.
- Doctors can add recurring slots and view their calendar.

## Bonus Features
- Doctor/admin login and navigation
- Doctor calendar view
- Recurring slot rules

## Developer Thinking Test (Scalability)
- Stateless REST APIs, JWT auth, DB indexing, connection pooling
- Use Redis for slot locking and caching
- Horizontal scaling with load balancer
- Background jobs for slot release/reminders
- Rate limiting with `express-rate-limit`
- CI/CD with GitHub Actions
- Deploy backend (Render), frontend (Vercel)


