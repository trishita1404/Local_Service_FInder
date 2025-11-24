// middleware/auth.js
const User = require("../model/User");

const authMiddleware = async (req, res, next) => {
  try {
    // Example: Using session
    if (req.session && req.session.userId) {
      const user = await User.findById(req.session.userId);
      if (!user) {
        return res.redirect("/user/login");
      }
      req.user = user; // attach user to request
      return next();
    }

    // Example: Using JWT from cookie
    // const token = req.cookies.accessToken;
    // if (token) { ...verify token, get user... }

    return res.redirect("/user/login"); // if no session/token
  } catch (err) {
    console.error("AuthMiddleware Error:", err);
    return res.redirect("/user/login");
  }
};

module.exports = authMiddleware;
