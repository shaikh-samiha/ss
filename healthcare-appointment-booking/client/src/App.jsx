import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import BookAppointment from "./pages/BookAppointment";
import { useAuth } from "./context/AuthContext";

function Home() {
  const { user } = useAuth();
  if (user) return <Navigate to={user.role === "doctor" ? "/doctor" : "/patient"} replace />;
  return (
    <div className="max-w-2xl mx-auto text-center mt-24">
      <h1 className="text-3xl font-bold text-slate-800 mb-3">Welcome to MediBook</h1>
      <p className="text-slate-500 mb-8">
        Book appointments with doctors in a few clicks. Patients find and book; doctors manage
        their schedule and confirm visits.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/patient"
          element={
            <ProtectedRoute role="patient">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor"
          element={
            <ProtectedRoute role="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book/:doctorId"
          element={
            <ProtectedRoute role="patient">
              <BookAppointment />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
