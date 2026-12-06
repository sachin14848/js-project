const bcrypt = require("bcrypt");

const SALT_ROUND = 10;

const getHash = async (password) => {
  const hash = await bcrypt.hash(password, SALT_ROUND);
  return hash;
};

const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

module.exports = {
  getHash,
  comparePassword,
  SALT_ROUND,
};
