const sendSuccessResponse = (res, data) => {
  res.status(200).json({
    success: true,
    data: data,
  });
};

const sendErrorResponse = (res, error) => {
  res.status(500).json({
    success: false,
    error: error,
  });
};

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
};
