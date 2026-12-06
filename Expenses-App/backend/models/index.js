const ExpenseModel = require('./expense-model');
const UserModel = require('./user-model');

UserModel.hasMany(ExpenseModel); // A HasMany B
ExpenseModel.belongsTo(UserModel); // A BelongsTo B

module.exports = {
    ExpenseModel,
    UserModel
}