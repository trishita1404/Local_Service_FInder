const express = require("express");
const router = express.Router();
const UserController = require("../controller/UserController");
const upload = require("../middleware/multer");

// Render Pages
router.get("/register", UserController.renderRegisterPage);
router.get("/verify-otp", UserController.renderVerifyOtpPage);
router.get("/login", UserController.renderLoginPage);
router.get("/success", UserController.renderSuccessPage);
router.get("/dashboard", UserController.renderDashboard);

// Edit Profile Routes
router.get("/edit-profile", UserController.renderEditProfile);
router.post("/edit-profile/:id", upload.single("profileImage"), UserController.updateProfile);

// POST Routes
router.post("/register", UserController.registerUser);
router.post("/verify-otp", UserController.verifyOtp);
router.post("/login", UserController.loginUser);

module.exports = router;



