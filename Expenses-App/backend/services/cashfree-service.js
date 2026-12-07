const { CFEnvironment, Cashfree } = require("cashfree-pg");

const CASHFREE_APP_ID = process.env.CASHFREE_APP_ID;
const CASHFREE_SECRET_KEY = process.env.CASHFREE_SECRET_KEY;

const cashfree = new Cashfree(CFEnvironment.SANDBOX, CASHFREE_APP_ID, CASHFREE_SECRET_KEY);

const createOrder = async ({
  orderAmount,
  orderId,
  customerId,
  customerPhone,
  currency = "INR",
}) => {
  try {
    const expiryDate = new Date(Date.now() + 60 * 60 * 1000); // one hour
    const formattedDate = expiryDate.toISOString();

    var request = {
      order_amount: orderAmount,
      order_currency: currency,
      order_id: orderId,
      customer_details: {
        customer_id: customerId,
        customer_phone: customerPhone,
      },
      order_meta: {
        return_url: "http://127.0.0.1:5500/Expenses-App/frontend/payment-return/index.html?orderid="+orderId,
        payment_methods: "cc,dc,upi",
      },
      order_expiry_time: formattedDate,
    };
    const response = await cashfree.PGCreateOrder(request);
    console.log("Cashfree Order is created : ", response);
    return response.data.payment_session_id;
  } catch (error) {
    console.error("Error Creating Order", error.response.data);
    throw new Error(error.response.data.message || error.message ||'Error Creating payment')
  }
};

module.exports = {
    createOrder
}
