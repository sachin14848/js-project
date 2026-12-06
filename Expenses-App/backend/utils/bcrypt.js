const bcrypt = require("bcrypt");

const SALT_ROUND = 10;

const getHash = async (password) => {
  const hash = await bcrypt.hash(password, SALT_ROUND, (err) => {
    if (err) {
      throw new Error({ message: "error password hashing" });
    }
  });
  return hash;
};

const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash, (err) => {
    if (err) {
      throw new Error({ message: "password do not match" });
    }
  });
};

module.exports = {
  getHash,
  comparePassword,
  SALT_ROUND,
};
