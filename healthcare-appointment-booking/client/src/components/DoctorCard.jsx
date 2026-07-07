import React from "react";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-2 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">{doctor.name}</h3>
        <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">
          {doctor.specialization || "General"}
        </span>
      </div>
      <p className="text-sm text-slate-500">{doctor.experienceYears} yrs experience</p>
      <p className="text-sm text-slate-500">Fee: ₹{doctor.consultationFee}</p>
      <Link
        to={`/book/${doctor._id}`}
        className="mt-2 text-center bg-brand-600 hover:bg-brand-700 text-white text-sm py-2 rounded-md"
      >
        Book Appointment
      </Link>
    </div>
  );
}
