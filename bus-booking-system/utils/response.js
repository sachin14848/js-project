const sendSuccessResponse = (res, data) => {
  return res.status(200).json({
    data,
    message: "Request successful",
    success: true,
  });
};

const sendErrorResponse = (res, err) => {
  const { statusCode, message } = err;
  return res
    .status(statusCode || 500)
    .json({ error: message || "Internal Server Error", success: false });
};

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
};