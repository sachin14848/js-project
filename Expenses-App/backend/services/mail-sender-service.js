
const Sib = require("sib-api-v3-sdk");

const sendEmail = async (email, subject, content, params = {}) => {
  try {
    const defaultClient = Sib.ApiClient.instance;

    const apiKey = defaultClient.authentications["api-key"];

    apiKey.apiKey = process.env.SMTP_EMAIL_API;

    const transactionalEmailApi =
      new Sib.TransactionalEmailsApi();

    const response = await transactionalEmailApi.sendTransacEmail({
      sender: {
        email: "sachinmishra14848@gmail.com",
        name: "24into7 trip",
      },
      to: [{ email }],
      subject,
      htmlContent: content,
    });

    console.log("Email sent:", response.messageId);

    return response;

  } catch (error) {
    console.error(
      "Email error:",
      error.response?.body || error.message
    );

    throw error;
  }
};

module.exports = { sendEmail };
