const {sendErrorResponse} = require('../utils/response')
const {verifyToke} = require('../utils/jwt-token')
const UserModel = require('../models/user-model')

const authentication = async (req, res, next) =>{
    try {
        const token = req.header('Authorization');
        const verifiedUser = verifyToke(token);
        const user = await UserModel.findByPk(verifiedUser.userId);
        req.user = user;
        next();
    } catch (error) {
        sendErrorResponse(res, {message: "Authentication Error!"}, 401);
    }
}

module.exports = authentication;