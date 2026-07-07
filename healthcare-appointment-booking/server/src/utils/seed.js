// Optional: populate a few sample doctors for quick local testing.
// Run with: npm run seed
require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");

const doctors = [
  {
    name: "Dr. Anika Rao",
    email: "anika.rao@clinic.com",
    password: "password123",
    role: "doctor",
    specialization: "Cardiology",
    experienceYears: 8,
    consultationFee: 800,
    availableSlots: [{ date: "2026-07-10", slots: ["10:00", "10:30", "11:00"] }],
  },
  {
    name: "Dr. Farhan Alam",
    email: "farhan.alam@clinic.com",
    password: "password123",
    role: "doctor",
    specialization: "Dermatology",
    experienceYears: 5,
    consultationFee: 600,
    availableSlots: [{ date: "2026-07-10", slots: ["14:00", "14:30", "15:00"] }],
  },
];

(async () => {
  await connectDB();
  await User.deleteMany({ role: "doctor" });
  await User.insertMany(doctors);
  console.log("Seeded sample doctors");
  process.exit(0);
})();
