import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    specialization: "",
    consultationFee: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const user = await register(form);
      navigate(user.role === "doctor" ? "/doctor" : "/patient");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-12 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Create your account</h1>
      {error && <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setForm({ ...form, role: "patient" })}
            className={`flex-1 py-2 rounded-md text-sm ${form.role === "patient" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"}`}
          >
            I'm a Patient
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, role: "doctor" })}
            className={`flex-1 py-2 rounded-md text-sm ${form.role === "doctor" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"}`}
          >
            I'm a Doctor
          </button>
        </div>

        <input
          required
          placeholder="Full name"
          className="border border-slate-300 rounded-md px-3 py-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          required
          placeholder="Email"
          className="border border-slate-300 rounded-md px-3 py-2"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Password (min 6 chars)"
          className="border border-slate-300 rounded-md px-3 py-2"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {form.role === "patient" && (
          <input
            placeholder="Phone (optional)"
            className="border border-slate-300 rounded-md px-3 py-2"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        )}

        {form.role === "doctor" && (
          <>
            <input
              placeholder="Specialization (e.g. Cardiology)"
              className="border border-slate-300 rounded-md px-3 py-2"
              value={form.specialization}
              onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            />
            <input
              type="number"
              placeholder="Consultation fee (₹)"
              className="border border-slate-300 rounded-md px-3 py-2"
              value={form.consultationFee}
              onChange={(e) => setForm({ ...form, consultationFee: e.target.value })}
            />
          </>
        )}

        <button
          disabled={busy}
          className="bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-md disabled:opacity-60"
        >
          {busy ? "Creating account..." : "Sign Up"}
        </button>
      </form>
      <p className="text-sm text-slate-500 mt-4">
        Already have an account? <Link to="/login" className="text-brand-600">Log in</Link>
      </p>
    </div>
  );
}
