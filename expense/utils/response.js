const sendSuccessResponse = (res, data, message = "Request successful", statusCode = 200) => {
  res.status(statusCode).json({
    status: "success",
    message,
    data,
  });
};

const sendErrorResponse = (res, error, statusCode = 500) => {
  res.status(statusCode).json({
    status: "error",
    message: error.message || "An error occurred",
  });
};

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
};