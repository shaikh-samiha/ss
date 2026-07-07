const express = require("express");
const {
  bookAppointment,
  getMyAppointments,
  updateStatus,
  cancelAppointment,
} = require("../controllers/appointmentController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, authorize("patient"), bookAppointment);
router.get("/me", protect, getMyAppointments);
router.patch("/:id/status", protect, authorize("doctor"), updateStatus);
router.delete("/:id", protect, authorize("patient"), cancelAppointment);

module.exports = router;
