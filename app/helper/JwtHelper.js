const jwt = require("jsonwebtoken");
const config = require("../config/config");

class JwtHelper {
  static generateAccessToken(user) {
    return jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      config.JWT_ACCESS_SECRET, //  this must have a value
      { expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m" }
    );
  }

  static generateRefreshToken(user) {
    return jwt.sign(
      { id: user._id },
      config.JWT_REFRESH_SECRET, //  this must have a value
      { expiresIn: process.env.JWT_REFRESH_EXPIRES || "7d" }
    );
  }

  static verifyAccessToken(token) {
    return jwt.verify(token, config.JWT_ACCESS_SECRET);
  }

  static verifyRefreshToken(token) {
    return jwt.verify(token, config.JWT_REFRESH_SECRET);
  }
}

module.exports = JwtHelper;
