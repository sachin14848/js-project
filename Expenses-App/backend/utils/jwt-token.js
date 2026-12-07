const jwt = require("jsonwebtoken");

const SECRET_KEY = "testkjasdhfkihakjdfjka";

const generateToken = (payload) => {
  return jwt.sign(payload, SECRET_KEY);
};

const verifyToke = (toke) => {
  return jwt.verify(toke, SECRET_KEY);
};

module.exports = {
  generateToken,
  verifyToke,
};
