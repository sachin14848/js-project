const departmantModel = require("./department");
const studentModel = require("./students");
const identityCardModel = require("./identity-card");
const courseModel = require("./courses");


// one-to-one relationship between Student and IdentityCard
studentModel.hasOne(identityCardModel, {
  foreignKey: "studentId",
  as: "identityCard",
});
identityCardModel.belongsTo(studentModel, {
  foreignKey: "studentId",
  as: "student",
});

// one-to-many relationship between Department and Student
studentModel.belongsTo(departmantModel, {
  foreignKey: "departmentId",
  as: "department",
});
departmantModel.hasMany(studentModel, {
  foreignKey: "departmentId",
  as: "students",
});

// many-to-many relationship between Student and Course
studentModel.belongsToMany(courseModel, {
  through: "StudentCourses",
  foreignKey: "studentId",
  otherKey: "courseId",
  as: "courses",
});
courseModel.belongsToMany(studentModel, {
  through: "StudentCourses",
  foreignKey: "courseId",
  otherKey: "studentId",
  as: "students",
});

module.exports = {
  departmantModel,
  studentModel,
  identityCardModel,
  courseModel,
};