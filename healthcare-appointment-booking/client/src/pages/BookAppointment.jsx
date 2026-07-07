import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(`/doctors/${doctorId}`).then((res) => {
      setDoctor(res.data.doctor);
      if (res.data.doctor.availableSlots.length > 0) {
        setSelectedDate(res.data.doctor.availableSlots[0].date);
      }
    });
  }, [doctorId]);

  const handleBook = async () => {
    setError("");
    if (!selectedDate || !selectedSlot) {
      setError("Please select a date and time slot");
      return;
    }
    setBusy(true);
    try {
      await api.post("/appointments", {
        doctorId,
        date: selectedDate,
        timeSlot: selectedSlot,
        reason,
      });
      navigate("/patient");
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    } finally {
      setBusy(false);
    }
  };

  if (!doctor) return <div className="p-8 text-center text-slate-500">Loading...</div>;

  const day = doctor.availableSlots.find((d) => d.date === selectedDate);

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
      <h1 className="text-xl font-bold text-slate-800">{doctor.name}</h1>
      <p className="text-sm text-slate-500 mb-6">
        {doctor.specialization} · ₹{doctor.consultationFee} per visit
      </p>

      {error && <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded">{error}</div>}

      <label className="text-sm font-medium text-slate-700">Date</label>
      <select
        className="border border-slate-300 rounded-md px-3 py-2 w-full mt-1 mb-4"
        value={selectedDate}
        onChange={(e) => {
          setSelectedDate(e.target.value);
          setSelectedSlot("");
        }}
      >
        {doctor.availableSlots.map((d) => (
          <option key={d.date} value={d.date}>
            {d.date}
          </option>
        ))}
      </select>

      <label className="text-sm font-medium text-slate-700">Time Slot</label>
      <div className="grid grid-cols-3 gap-2 mt-1 mb-4">
        {day && day.slots.length > 0 ? (
          day.slots.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              className={`py-2 rounded-md text-sm border ${
                selectedSlot === slot
                  ? "bg-brand-600 text-white border-brand-600"
                  : "border-slate-300 text-slate-600"
              }`}
            >
              {slot}
            </button>
          ))
        ) : (
          <p className="text-sm text-slate-400 col-span-3">No slots available on this date.</p>
        )}
      </div>

      <label className="text-sm font-medium text-slate-700">Reason for visit (optional)</label>
      <textarea
        className="border border-slate-300 rounded-md px-3 py-2 w-full mt-1 mb-6"
        rows={3}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <button
        disabled={busy}
        onClick={handleBook}
        className="w-full bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-md disabled:opacity-60"
      >
        {busy ? "Booking..." : "Confirm Booking"}
      </button>
    </div>
  );
}
