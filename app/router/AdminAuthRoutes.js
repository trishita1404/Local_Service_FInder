// app/router/AdminAuthRoutes.js
const express = require("express");
const router = express.Router();
const AuthController = require("../controller/AuthController");

// Admin login page
router.get("/login", AuthController.adminLoginPage);

// Admin login form submit
router.post("/login", AuthController.adminLogin);

// Admin logout
router.get("/logout", AuthController.adminLogout);

module.exports = router;



