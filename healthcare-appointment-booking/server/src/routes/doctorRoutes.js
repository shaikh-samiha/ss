const express = require("express");
const { listDoctors, getDoctor, setAvailability } = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", listDoctors);
router.get("/:id", getDoctor);
router.put("/availability", protect, authorize("doctor"), setAvailability);

module.exports = router;
