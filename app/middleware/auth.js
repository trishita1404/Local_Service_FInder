const jwt = require("jsonwebtoken");
const User = require("../model/User");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    console.log(token)

    if (!token) {
      return res.redirect("/user/login");
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET || "mysecretkey");

    // Find user
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.redirect("/user/login");
    }

    req.user = user; // attach user to request
    next();

  } catch (err) {
    console.error("Auth Error:", err);
    return res.redirect("/user/login");
  }
};

module.exports = authMiddleware;
