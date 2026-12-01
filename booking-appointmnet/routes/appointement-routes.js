const express = require("express");
const router = express.Router();
const { bookAppointment, getAllAppointments, deleteAppointment } = require("../controllers/appointment-controller");

router.post("/", bookAppointment);
router.get("/", getAllAppointments);
router.delete("/:id", deleteAppointment);

module.exports = router;