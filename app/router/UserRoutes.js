const express = require("express");
const router = express.Router();
const UserController = require("../controller/UserController");
const upload = require("../middleware/multer");

/**
 * @openapi
 * /user/register:
 *   get:
 *     summary: Render user registration page
 *     tags:
 *       - User Pages
 *     responses:
 *       '200':
 *         description: Registration page rendered
 */
router.get("/register", UserController.renderRegisterPage);

/**
 * @openapi
 * /user/verify-otp:
 *   get:
 *     summary: Render OTP verification page
 *     tags:
 *       - User Pages
 *     responses:
 *       200:
 *         description: OTP page rendered
 */
router.get("/verify-otp", UserController.renderVerifyOtpPage);

/**
 * @openapi
 * /user/login:
 *   get:
 *     summary: Render login page
 *     tags:
 *       - User Pages
 *     responses:
 *       200:
 *         description: Login page rendered
 */
router.get("/login", UserController.renderLoginPage);

/**
 * @openapi
 * /user/success:
 *   get:
 *     summary: Render success page
 *     tags:
 *       - User Pages
 *     responses:
 *       200:
 *         description: Success page rendered
 */
router.get("/success", UserController.renderSuccessPage);

/**
 * @openapi
 * /user/dashboard:
 *   get:
 *     summary: Render user dashboard
 *     tags:
 *       - User Pages
 *     responses:
 *       200:
 *         description: Dashboard rendered
 */
router.get("/dashboard", UserController.renderDashboard);

/**
 * @openapi
 * /user/edit-profile:
 *   get:
 *     summary: Render edit profile page
 *     tags:
 *       - User Profile
 *     responses:
 *       200:
 *         description: Edit profile page rendered
 */
router.get("/edit-profile", UserController.renderEditProfile);

/**
 * @openapi
 * /user/edit-profile/{id}:
 *   post:
 *     summary: Update user profile
 *     tags:
 *       - User Profile
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               profileImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Profile updated successfully
 */
router.post("/edit-profile/:id", upload.single("profileImage"), UserController.updateProfile);

/**
 * @openapi
 * /user/register:
 *   post:
 *     summary: Register a new user
 *     tags:
 *       - User Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered
 */
router.post("/register", UserController.registerUser);

/**
 * @openapi
 * /user/verify-otp:
 *   post:
 *     summary: Verify OTP for user registration
 *     tags:
 *       - User Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               otp:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP verified
 */
router.post("/verify-otp", UserController.verifyOtp);

/**
 * @openapi
 * /user/login:
 *   post:
 *     summary: Login user
 *     tags:
 *       - User Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login", UserController.loginUser);

/**
 * @openapi
 * /user/logout:
 *   get:
 *     summary: Logout user and destroy session
 *     tags:
 *       - User Auth
 *     responses:
 *       200:
 *         description: Logged out successfully
 */
router.get("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) console.error(err);
    res.clearCookie("connect.sid"); 
    res.redirect("/");
  });
});

module.exports = router;
