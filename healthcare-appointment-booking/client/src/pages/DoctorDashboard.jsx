import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newDate, setNewDate] = useState("");
  const [newSlots, setNewSlots] = useState("");
  const [savedSlots, setSavedSlots] = useState(user?.availableSlots || []);

  const loadAppointments = async () => {
    const res = await api.get("/appointments/me");
    setAppointments(res.data.appointments);
  };

  useEffect(() => {
    loadAppointments().finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/appointments/${id}/status`, { status });
    loadAppointments();
  };

  const addAvailability = async () => {
    if (!newDate || !newSlots.trim()) return;
    const slots = newSlots.split(",").map((s) => s.trim()).filter(Boolean);
    const res = await api.put("/doctors/availability", { date: newDate, slots });
    setSavedSlots(res.data.availableSlots);
    setNewDate("");
    setNewSlots("");
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Manage Availability</h1>
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-10 flex flex-wrap gap-3 items-end">
        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">Date</label>
          <input
            type="date"
            className="border border-slate-300 rounded-md px-3 py-2"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
          />
        </div>
        <div className="flex-1 min-w-[220px]">
          <label className="text-sm font-medium text-slate-700 block mb-1">
            Time slots (comma-separated, e.g. 10:00, 10:30, 11:00)
          </label>
          <input
            className="border border-slate-300 rounded-md px-3 py-2 w-full"
            value={newSlots}
            onChange={(e) => setNewSlots(e.target.value)}
          />
        </div>
        <button
          onClick={addAvailability}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-md"
        >
          Save Slots
        </button>
      </div>

      {savedSlots.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {savedSlots.map((d) => (
            <span key={d.date} className="text-xs bg-slate-100 px-3 py-1.5 rounded-full text-slate-600">
              {d.date}: {d.slots.join(", ") || "fully booked"}
            </span>
          ))}
        </div>
      )}

      <h2 className="text-xl font-bold text-slate-800 mb-4">Appointments</h2>
      <div className="bg-white rounded-xl border border-slate-200 divide-y">
        {appointments.length === 0 && (
          <p className="p-4 text-slate-500">No appointments yet.</p>
        )}
        {appointments.map((a) => (
          <div key={a._id} className="p-4 flex items-center justify-between flex-wrap gap-2">
            <div>
              <p className="font-medium text-slate-800">{a.patient?.name}</p>
              <p className="text-sm text-slate-500">
                {a.date} at {a.timeSlot} {a.reason ? `· ${a.reason}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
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
              {a.status === "pending" && (
                <>
                  <button
                    onClick={() => updateStatus(a._id, "confirmed")}
                    className="text-sm text-green-600 hover:underline"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => updateStatus(a._id, "cancelled")}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Decline
                  </button>
                </>
              )}
              {a.status === "confirmed" && (
                <button
                  onClick={() => updateStatus(a._id, "completed")}
                  className="text-sm text-brand-600 hover:underline"
                >
                  Mark Completed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
