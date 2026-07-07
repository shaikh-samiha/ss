# MediBook — Patient Appointment Booking System

A full-stack healthcare appointment booking app. Patients search for doctors and book slots;
doctors set their availability and confirm/decline/complete appointments.

**Stack:** React (Vite) + Tailwind CSS · Node.js + Express · MongoDB (Mongoose) · JWT auth

---

## Project Structure

```
healthcare-appointment-booking/
├── server/                 # Express API
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/         # User.js, Appointment.js
│   │   ├── controllers/    # authController, doctorController, appointmentController
│   │   ├── routes/
│   │   ├── middleware/     # auth.js (JWT + role guard), errorHandler.js
│   │   ├── utils/seed.js   # optional sample doctor data
│   │   └── server.js
│   ├── package.json
│   └── .env.example
└── client/                 # React app
    ├── src/
    │   ├── pages/           # Login, Register, PatientDashboard, DoctorDashboard, BookAppointment
    │   ├── components/      # Navbar, DoctorCard, ProtectedRoute
    │   ├── context/AuthContext.jsx
    │   ├── services/api.js
    │   └── App.jsx
    ├── package.json
    └── .env.example
```

## Features

- **Auth:** JWT-based register/login, two roles — `patient` and `doctor`
- **Doctors:** list/search by specialization, set their own available dates & time slots
- **Patients:** browse doctors, book an open slot, view their bookings, cancel
- **Doctors:** view their schedule, confirm / decline / mark completed
- Double-booking is prevented at the database level (unique index on doctor+date+timeSlot)

## Local Setup

### 1. Backend

```bash
cd server
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm install
npm run seed               # optional: adds 2 sample doctors
npm run dev                 # starts on http://localhost:5000
```

You need a running MongoDB instance — either local (`mongodb://127.0.0.1:27017/...`) or a free
[MongoDB Atlas](https://www.mongodb.com/atlas) cluster (recommended for a client demo, since it
doesn't depend on your machine).

### 2. Frontend

```bash
cd client
cp .env.example .env       # defaults to http://localhost:5000/api, adjust if needed
npm install
npm run dev                 # starts on http://localhost:5173
```

Open `http://localhost:5173`, register as a doctor first (set specialization + fee), add
availability from the Doctor Dashboard, then register a second account as a patient to book it.

## API Reference

| Method | Endpoint                          | Auth        | Description                       |
|--------|------------------------------------|-------------|------------------------------------|
| POST   | `/api/auth/register`              | —           | Create patient or doctor account   |
| POST   | `/api/auth/login`                 | —           | Log in, returns JWT                |
| GET    | `/api/auth/me`                    | ✅          | Current logged-in user             |
| GET    | `/api/doctors`                    | —           | List doctors (optional `?specialization=`) |
| GET    | `/api/doctors/:id`                | —           | Single doctor + their available slots |
| PUT    | `/api/doctors/availability`       | ✅ doctor   | Add/update available slots for a date |
| POST   | `/api/appointments`               | ✅ patient  | Book a slot                        |
| GET    | `/api/appointments/me`            | ✅          | Patient: own bookings · Doctor: own schedule |
| PATCH  | `/api/appointments/:id/status`    | ✅ doctor   | confirm / cancel / complete        |
| DELETE | `/api/appointments/:id`           | ✅ patient  | Cancel own booking                 |

## Recommended 2-Person Split

**Person A — Backend & Data**
- MongoDB setup (Atlas), models, auth (JWT), all controllers/routes
- Deploy backend (Render / Railway) and share the live API URL

**Person B — Frontend & UI**
- Wire up pages to the API (`services/api.js` is already set up with the axios instance + token interceptor)
- Polish styling/branding, add loading/empty states, deploy to Vercel/Netlify

Both of you can work in parallel from day one — the API contract above is stable, so Person B
can build the UI against it even before the backend is live, using the mock shapes described in
each controller file.

## Deployment Notes

- **Backend:** Render, Railway, or Fly.io all support Node + env vars out of the box. Set
  `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL, for CORS) in their dashboard.
- **Frontend:** Vercel or Netlify. Set `VITE_API_URL` to your deployed backend's `/api` URL.
- Remember to update `CLIENT_URL` in the backend's env once the frontend is deployed, or CORS
  will block requests.

## Next Steps / Possible Extensions

- Email/SMS reminders for upcoming appointments
- Admin role for managing doctors and viewing platform-wide stats
- Doctor profile photos and patient reviews
- Calendar view instead of the flat slot list

- ## Contribution

Initial documentation improvements.
