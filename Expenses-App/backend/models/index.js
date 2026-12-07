const ExpenseModel = require('./expense-model');
const UserModel = require('./user-model');
const PaymentModel = require('./payment-model');

UserModel.hasMany(ExpenseModel); // A HasMany B
ExpenseModel.belongsTo(UserModel); // A BelongsTo B

UserModel.hasMany(PaymentModel);
PaymentModel.belongsTo(UserModel)

module.exports = {
    ExpenseModel,
    UserModel,
    PaymentModel
}