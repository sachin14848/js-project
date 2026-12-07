const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const { createOrder } = require("../services/cashfree-service");

const createPayment = async (req, res) => {
  try {
    const paymentId = await createOrder({
      orderAmount: 2000,
      customerId: "1",
      customerPhone: "9999999999",
      orderId: "order-" + Date.now(),
    });
    sendSuccessResponse(res, { paymentId });
  } catch (err) {
    sendErrorResponse(res, { message: err.message });
  }
};

module.exports = {
  createPayment,
};
