const sendErrorResponse = (res, error) => {
  const { statusCode, message } = error;
  return res.status(statusCode || 500).send({
    statusCode: statusCode || 500,
    message,
    success: false,
  });
};

const sendSuccessResponse = (res, data, statusCode) => {
  return res.status(statusCode || 200).send({
    data,
    message: "Success",
    statusCode: statusCode || 200,
    success: true,
  });
};

module.exports = {
  sendErrorResponse,
  sendSuccessResponse,
};
