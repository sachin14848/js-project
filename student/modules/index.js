const departmantModel = require("./department");
const studentModel = require("./student");
const identityCardModel = require("./identity-card");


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

module.exports = {
  departmantModel,
  studentModel,
  identityCardModel,
};