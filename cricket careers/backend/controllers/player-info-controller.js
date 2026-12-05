const PlayerInfoModel = require('../models/player-info-model');
const { sendErrorResponse, sendSuccessResponse } = require('../utils/response');

const createPlayerInfo = async (req, res) => {
  const player = req.body;
  try {
    const newPlayerInfo = await PlayerInfoModel.create(player);
    return sendSuccessResponse(res, newPlayerInfo);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const updatePlayerInfo = async (req, res) => {
  const playerId = req.params.id;
  const updatedData = req.body;
  try {
    const playerInfo = await PlayerInfoModel.findByPk(playerId);
    if (!playerInfo) {
      return sendErrorResponse(res, { message: 'Player not found' });
    }
    await playerInfo.update(updatedData);
    return sendSuccessResponse(res, playerInfo);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getPlayerInfo = async (req, res) => {
  const playerId = req.params.id;
  try {
    const playerInfo = await PlayerInfoModel.findByPk(playerId);
    if (!playerInfo) {
      return sendErrorResponse(res, { message: 'Player not found' });
    }
    return sendSuccessResponse(res, playerInfo);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const deletePlayerInfo = async (req, res) => {
  const playerId = req.params.id;
  try {
    const playerInfo = await PlayerInfoModel.findByPk(playerId);
    if (!playerInfo) {
      return sendErrorResponse(res, { message: 'Player not found' });
    }
    await playerInfo.destroy();
    return sendSuccessResponse(res, { message: 'Player deleted successfully' });
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getAllPlayerInfo = async (req, res) => {
  try {
    const players = await PlayerInfoModel.findAll();
    return sendSuccessResponse(res, players);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const searchPlayerInfo = async (req, res) => {
  const { search } = req.query;
  const whereClause = {};
  if (search) {
    whereClause.name = { [require('sequelize').Op.like]: `%${search}%` };
  }
  try {
    const players = await PlayerInfoModel.findAll({ where: whereClause });
    return sendSuccessResponse(res, players);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};


module.exports = {
  createPlayerInfo,
  updatePlayerInfo,
  getPlayerInfo,
  deletePlayerInfo,
  getAllPlayerInfo,
  searchPlayerInfo
};