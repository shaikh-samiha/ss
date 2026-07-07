const User = require("../models/User");

// GET /api/doctors  (public list, optional ?specialization=)
const listDoctors = async (req, res, next) => {
  try {
    const filter = { role: "doctor" };
    if (req.query.specialization) {
      filter.specialization = new RegExp(req.query.specialization, "i");
    }
    const doctors = await User.find(filter).select("-password");
    res.json({ doctors });
  } catch (err) {
    next(err);
  }
};

// GET /api/doctors/:id
const getDoctor = async (req, res, next) => {
  try {
    const doctor = await User.findOne({ _id: req.params.id, role: "doctor" }).select("-password");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json({ doctor });
  } catch (err) {
    next(err);
  }
};

// PUT /api/doctors/availability  (doctor sets their own slots)
const setAvailability = async (req, res, next) => {
  try {
    const { date, slots } = req.body; // { date: "2026-07-10", slots: ["10:00","10:30"] }
    if (!date || !Array.isArray(slots)) {
      return res.status(400).json({ message: "date and slots[] are required" });
    }

    const doctor = req.user;
    const existingDay = doctor.availableSlots.find((d) => d.date === date);
    if (existingDay) {
      existingDay.slots = slots;
    } else {
      doctor.availableSlots.push({ date, slots });
    }
    await doctor.save();
    res.json({ availableSlots: doctor.availableSlots });
  } catch (err) {
    next(err);
  }
};

module.exports = { listDoctors, getDoctor, setAvailability };
