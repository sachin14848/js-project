const sendSuccessResponse = (
  res,
  data,
  message = "success",
  statusCode = 200,
) => {
  res.status(statusCode).json({
    data,
    success: true,
    message,
  });
};

const sendErrorResponse = (res, error, statusCode = 500) => {
  res.status(statusCode).json({
    success: false,
    message: error.message || "An error occurred",
    error,
  });
}

module.exports = {
  sendErrorResponse,
  sendSuccessResponse,
};
