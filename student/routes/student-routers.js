const express = require("express");
const { createStudent, getStudentById, getStudents,deleteStudentById, updateStudent} = require("../controllers/student-controller");

const router = express.Router();

router.post("/", createStudent);
router.get("/", getStudents);
router.get("/:id", getStudentById);
router.delete("/:id", deleteStudentById);
router.put("/:id", updateStudent);


module.exports = router;