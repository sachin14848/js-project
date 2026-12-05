const sendSuccessResponse = (res, data, message, statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

const sendErrorResponse = (res, error, statusCode = 500) => {
  res.status(statusCode).json({
    success: false,
    message: error.message || "An error occurred",
    error,
  });
}

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
};