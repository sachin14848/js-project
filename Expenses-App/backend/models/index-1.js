const ExpenseModel = require("./expense-model");
const UserModel = require("./user-model");
const PaymentModel = require("./payment-model");
const ForgotPasswordRequestsModel = require("./ForgotPasswordRequests-model");

UserModel.hasMany(ExpenseModel); // A HasMany B
ExpenseModel.belongsTo(UserModel); // A BelongsTo B

UserModel.hasMany(PaymentModel);
PaymentModel.belongsTo(UserModel);

UserModel.hasMany(ForgotPasswordRequestsModel);
ForgotPasswordRequestsModel.belongsTo(UserModel);

module.exports = {
  ExpenseModel,
  UserModel,
  PaymentModel,
  ForgotPasswordRequestsModel,
};
