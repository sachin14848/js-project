const express = require("express");
const router = express.Router();

const { getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse } = require("../controllers/courseControllers");

// GET all courses
router.get("/", getAllCourses);

// GET a course by ID
router.get("/:id", getCourseById);

// POST a new course
router.post("/", createCourse);

// PUT update a course by ID
router.put("/:id", updateCourse);

// DELETE a course by ID
router.delete("/:id", deleteCourse);

module.exports = router;