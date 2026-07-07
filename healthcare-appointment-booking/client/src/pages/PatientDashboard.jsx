import React, { useEffect, useState } from "react";
import api from "../services/api";
import DoctorCard from "../components/DoctorCard";

export default function PatientDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [specialization, setSpecialization] = useState("");
  const [loading, setLoading] = useState(true);

  const loadDoctors = async () => {
    const res = await api.get("/doctors", { params: specialization ? { specialization } : {} });
    setDoctors(res.data.doctors);
  };

  const loadAppointments = async () => {
    const res = await api.get("/appointments/me");
    setAppointments(res.data.appointments);
  };

  useEffect(() => {
    setLoading(true);
    Promise.all([loadDoctors(), loadAppointments()]).finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [specialization]);

  const cancelAppointment = async (id) => {
    await api.delete(`/appointments/${id}`);
    loadAppointments();
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Find a Doctor</h1>
      <input
        placeholder="Filter by specialization..."
        className="border border-slate-300 rounded-md px-3 py-2 mb-6 w-full max-w-xs"
        value={specialization}
        onChange={(e) => setSpecialization(e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {doctors.length === 0 && (
          <p className="text-slate-500 col-span-full">No doctors found.</p>
        )}
        {doctors.map((d) => (
          <DoctorCard key={d._id} doctor={d} />
        ))}
      </div>

      <h2 className="text-xl font-bold text-slate-800 mb-4">My Appointments</h2>
      <div className="bg-white rounded-xl border border-slate-200 divide-y">
        {appointments.length === 0 && (
          <p className="p-4 text-slate-500">No appointments booked yet.</p>
        )}
        {appointments.map((a) => (
          <div key={a._id} className="p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">{a.doctor?.name}</p>
              <p className="text-sm text-slate-500">
                {a.date} at {a.timeSlot} · {a.doctor?.specialization}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-xs px-2 py-1 rounded-full capitalize ${
                  a.status === "confirmed"
                    ? "bg-green-100 text-green-700"
                    : a.status === "cancelled"
                    ? "bg-red-100 text-red-700"
                    : a.status === "completed"
                    ? "bg-slate-200 text-slate-600"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {a.status}
              </span>
              {a.status === "pending" || a.status === "confirmed" ? (
                <button
                  onClick={() => cancelAppointment(a._id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
