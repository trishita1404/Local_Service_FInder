const express = require("express");
const router = express.Router();
const AdminServiceController = require("../controller/AdminServiceController");
const upload = require("../middleware/multerCloud"); // Cloudinary multer

/**
 * @openapi
 * /admin/services:
 *   get:
 *     summary: List all services (Admin)
 *     tags:
 *       - Admin Services
 *     responses:
 *       200:
 *         description: Services list returned
 */
router.get("/", AdminServiceController.listServices);

/**
 * @openapi
 * /admin/services/add:
 *   get:
 *     summary: Show add service form (Admin)
 *     tags:
 *       - Admin Services
 *     responses:
 *       200:
 *         description: Add service form rendered
 */
router.get("/add", AdminServiceController.showAddForm);

/**
 * @openapi
 * /admin/services/add:
 *   post:
 *     summary: Create a new service (Admin)
 *     tags:
 *       - Admin Services
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Service created successfully
 */
router.post("/add", upload.single("image"), AdminServiceController.createService);

/**
 * @openapi
 * /admin/services/{id}/edit:
 *   get:
 *     summary: Show edit form for a service (Admin)
 *     tags:
 *       - Admin Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       200:
 *         description: Edit form rendered
 */
router.get("/:id/edit", AdminServiceController.showEditForm);

/**
 * @openapi
 * /admin/services/{id}/edit:
 *   post:
 *     summary: Update a service (Admin)
 *     tags:
 *       - Admin Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Service updated successfully
 */
router.post("/:id/edit", upload.single("image"), AdminServiceController.updateService);

/**
 * @openapi
 * /admin/services/{id}/delete:
 *   post:
 *     summary: Delete a service (Admin)
 *     tags:
 *       - Admin Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       200:
 *         description: Service deleted successfully
 */
router.post("/:id/delete", AdminServiceController.deleteService);

/**
 * @openapi
 * /admin/services/{serviceId}/subservices:
 *   get:
 *     summary: List all sub-services under a service (Admin)
 *     tags:
 *       - Admin Sub-Services
 *     parameters:
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       200:
 *         description: Sub-services listed
 */
router.get("/:serviceId/subservices", AdminServiceController.listSubServices);

/**
 * @openapi
 * /admin/services/{serviceId}/subservices/add:
 *   get:
 *     summary: Show add sub-service form (Admin)
 *     tags:
 *       - Admin Sub-Services
 *     parameters:
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       200:
 *         description: Add sub-service form rendered
 */
router.get("/:serviceId/subservices/add", AdminServiceController.showAddSubServiceForm);

/**
 * @openapi
 * /admin/services/{serviceId}/subservices/add:
 *   post:
 *     summary: Create sub-service (Admin)
 *     tags:
 *       - Admin Sub-Services
 *     parameters:
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Sub-service created
 */
router.post("/:serviceId/subservices/add", AdminServiceController.createSubService);

/**
 * @openapi
 * /admin/services/{serviceId}/subservices/delete/{subServiceId}:
 *   post:
 *     summary: Delete sub-service (Admin)
 *     tags:
 *       - Admin Sub-Services
 *     parameters:
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: subServiceId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sub-service deleted
 */
router.post("/:serviceId/subservices/delete/:subServiceId", AdminServiceController.deleteSubService);

module.exports = router;

