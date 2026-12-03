const { sendSuccessResponse, sendErrorResponse } = require("../utils/response");
const CourseModel = require("../modules/courses");

const createCourse = async (req, res) => {
  const { name } = req.body;
  try {
    const newCourse = await CourseModel.create({ name });
    return sendSuccessResponse(res, newCourse);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
}

const getAllCourses = async (req, res) => {
  try {
    const courses = await CourseModel.findAll();
    return sendSuccessResponse(res, courses);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};


const getCourseById = async (req, res) => {
  const { id } = req.params;
  try {
    const course = await CourseModel.findByPk(id);
    if (!course) {
      return sendErrorResponse(res, { message: "Course not found" }, 404);
    }
    return sendSuccessResponse(res, course);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const updateCourse = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const course = await CourseModel.findByPk(id);
    if (!course) {
      return sendErrorResponse(res, { message: "Course not found" }, 404);
    }
    course.name = name;
    await course.save();
    return sendSuccessResponse(res, course);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const deleteCourse = async (req, res) => {
  const { id } = req.params;
  try {
    const course = await CourseModel.findByPk(id);
    if (!course) {
      return sendErrorResponse(res, { message: "Course not found" }, 404);
    }
    await course.destroy();
    return sendSuccessResponse(res, { message: "Course deleted successfully" });
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};