const express = require("express");
const router = express.Router();
const adminController = require("../controller/AdminController"); // instance
const ServiceController = require("../controller/ServiceController"); // static
const AdminAuth = require("../middleware/adminAuth");

/**
 * @openapi
 * /admin/dashboard:
 *   get:
 *     summary: Render admin dashboard
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard page rendered
 */
router.get("/dashboard", AdminAuth.check, adminController.dashboard);

/**
 * @openapi
 * /admin/users:
 *   get:
 *     summary: List all users (Admin)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users list rendered
 */
router.get("/users", AdminAuth.check, adminController.users);

/**
 * @openapi
 * /admin/user/view/{id}:
 *   get:
 *     summary: View a user's details (Admin)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User details page rendered
 *       404:
 *         description: User not found
 */
router.get("/user/view/:id", AdminAuth.check, adminController.viewUser);

/**
 * @openapi
 * /admin/user/edit/{id}:
 *   get:
 *     summary: Render edit user form (Admin)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: Edit user form rendered
 */
router.get("/user/edit/:id", AdminAuth.check, adminController.editUser);

/**
 * @openapi
 * /admin/user/edit/{id}:
 *   post:
 *     summary: Update a user's details (Admin)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: User updated successfully
 */
router.post("/user/edit/:id", AdminAuth.check, adminController.updateUser);

/**
 * @openapi
 * /admin/user/delete/{id}:
 *   get:
 *     summary: Delete a user (Admin)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User deleted successfully
 */
router.get("/user/delete/:id", AdminAuth.check, adminController.deleteUser);

module.exports = router;
