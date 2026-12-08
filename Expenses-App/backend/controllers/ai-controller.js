const { getContent } = require("../services/ai-service");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");

const askByAI = async (req, res) => {
  try {
    const content = req.body.desc;
    const newContent = `Give one category for ${content}. i am trying to create expense tracker`;
    const data = await getContent(newContent);
    return sendSuccessResponse(res, data);
  } catch (error) {
    console.error(error);
    return sendErrorResponse(res, {
      message: error.message || "Error ask by IA.",
    });
  }
};

module.exports = { askByAI };
