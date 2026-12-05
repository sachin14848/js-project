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

const sendErrorResponse = (res, message, statusCode = 500) => {
  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = {
  sendErrorResponse,
  sendSuccessResponse,
};
