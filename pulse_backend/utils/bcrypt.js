const bcrypt = require('bcryptjs');

/**
 * Hash password menggunakan bcrypt
 * @param {string} password - Password yang akan di-hash
 * @returns {Promise<string>} - Hashed password
 */
const hashPassword = async (password) => {
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
  } catch (error) {
    throw new Error('Error hashing password: ' + error.message);
  }
};

/**
 * Verifikasi password dengan hash
 * @param {string} password - Password plain text
 * @param {string} hashedPassword - Hashed password dari database
 * @returns {Promise<boolean>} - True jika password cocok
 */
const verifyPassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (error) {
    throw new Error('Error verifying password: ' + error.message);
  }
};

/**
 * Generate salt untuk bcrypt
 * @param {number} rounds - Jumlah salt rounds (default: 10)
 * @returns {Promise<string>} - Generated salt
 */
const generateSalt = async (rounds = 10) => {
  try {
    const salt = await bcrypt.genSalt(rounds);
    return salt;
  } catch (error) {
    throw new Error('Error generating salt: ' + error.message);
  }
};

module.exports = {
  hashPassword,
  verifyPassword,
  generateSalt
};