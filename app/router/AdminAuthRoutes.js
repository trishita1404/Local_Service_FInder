const express = require("express");
const router = express.Router();
const AuthController = require("../controller/AuthController");

/**
 * @openapi
 * /admin/login:
 *   get:
 *     summary: Render admin login page
 *     tags:
 *       - Admin Auth
 *     responses:
 *       200:
 *         description: Admin login page rendered
 */
router.get("/login", AuthController.adminLoginPage);

/**
 * @openapi
 * /admin/login:
 *   post:
 *     summary: Submit admin login form
 *     tags:
 *       - Admin Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Admin login successful
 *       401:
 *         description: Invalid credentials
 */
router.post("/login", AuthController.adminLogin);

/**
 * @openapi
 * /admin/logout:
 *   get:
 *     summary: Admin logout
 *     tags:
 *       - Admin Auth
 *     responses:
 *       200:
 *         description: Admin logged out successfully
 */
router.get("/logout", AuthController.adminLogout);

module.exports = router;
