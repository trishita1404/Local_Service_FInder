const express = require("express");
const router = express.Router();
const adminController = require("../controller/AdminController"); // instance
const ServiceController = require("../controller/ServiceController"); // static
const AdminAuth = require("../middleware/adminAuth");

// Dashboard & panels
router.get("/dashboard", AdminAuth.check, adminController.dashboard);
router.get("/users", AdminAuth.check, adminController.users);


// Users actions
router.get("/user/view/:id", AdminAuth.check, adminController.viewUser);
router.get("/user/edit/:id", AdminAuth.check, adminController.editUser);
router.post("/user/edit/:id", AdminAuth.check, adminController.updateUser);
router.get("/user/delete/:id", AdminAuth.check, adminController.deleteUser);


module.exports = router;


