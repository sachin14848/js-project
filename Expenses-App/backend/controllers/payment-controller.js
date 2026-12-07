const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const { createOrder, getOrderStatus } = require("../services/cashfree-service");
const PaymentModel = require("../models/payment-model");

const createPayment = async (req, res) => {
  try {
    const pay = {
      orderId: "order-" + Date.now(),
      orderAmount: 2000,
      customerId: "1",
      customerPhone: "9999999999",
    };
    const paymentId = await createOrder(pay);
    await PaymentModel.create({ ...pay, amount: pay.orderAmount, paymentId, UserId: 1, status: "Pending" });
    return sendSuccessResponse(res, { paymentId });
  } catch (err) {
    return sendErrorResponse(res, { message: err.message });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const order = await PaymentModel.findOne({ where: { orderId } });
    if (!order) {
      return sendErrorResponse(
        res,
        { message: `Order with ${orderId} not found` },
        404,
      );
    }
    console.log("Order Id", orderId, order.orderId)
    const newStatus = await getOrderStatus(order.createAt, orderId);
    const updateOrder = await PaymentModel.update(
      { ...order, status: newStatus },
      { where: { id: order.id } },
    );
    return sendSuccessResponse(res, {status: newStatus});
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error verifying payment" });
  }
};

module.exports = {
  createPayment,
  verifyPayment
};
