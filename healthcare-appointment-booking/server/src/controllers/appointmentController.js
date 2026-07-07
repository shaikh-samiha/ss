const Appointment = require("../models/Appointment");
const User = require("../models/User");

// POST /api/appointments  (patient books a slot)
const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, reason } = req.body;
    if (!doctorId || !date || !timeSlot) {
      return res.status(400).json({ message: "doctorId, date and timeSlot are required" });
    }

    const doctor = await User.findOne({ _id: doctorId, role: "doctor" });
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const day = doctor.availableSlots.find((d) => d.date === date);
    if (!day || !day.slots.includes(timeSlot)) {
      return res.status(400).json({ message: "That slot is not available" });
    }

    // Unique index on (doctor, date, timeSlot) guards against double booking
    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date,
      timeSlot,
      reason,
    });

    // remove the booked slot from doctor's availability
    day.slots = day.slots.filter((s) => s !== timeSlot);
    await doctor.save();

    res.status(201).json({ appointment });
  } catch (err) {
    next(err);
  }
};

// GET /api/appointments/me  (patient: their bookings | doctor: their schedule)
const getMyAppointments = async (req, res, next) => {
  try {
    const filter = req.user.role === "doctor" ? { doctor: req.user._id } : { patient: req.user._id };
    const appointments = await Appointment.find(filter)
      .populate("patient", "name email phone")
      .populate("doctor", "name specialization")
      .sort({ date: 1, timeSlot: 1 });

    res.json({ appointments });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/appointments/:id/status  (doctor confirms/completes/cancels)
const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ["confirmed", "cancelled", "completed"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `status must be one of ${allowed.join(", ")}` });
    }

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    if (String(appointment.doctor) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can only update your own appointments" });
    }

    appointment.status = status;
    await appointment.save();
    res.json({ appointment });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/appointments/:id  (patient cancels their own booking)
const cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    if (String(appointment.patient) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can only cancel your own appointments" });
    }

    appointment.status = "cancelled";
    await appointment.save();

    // release the slot back to the doctor's availability
    const doctor = await User.findById(appointment.doctor);
    if (doctor) {
      const day = doctor.availableSlots.find((d) => d.date === appointment.date);
      if (day && !day.slots.includes(appointment.timeSlot)) {
        day.slots.push(appointment.timeSlot);
        await doctor.save();
      }
    }

    res.json({ message: "Appointment cancelled", appointment });
  } catch (err) {
    next(err);
  }
};

module.exports = { bookAppointment, getMyAppointments, updateStatus, cancelAppointment };
