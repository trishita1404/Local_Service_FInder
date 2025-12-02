const express = require('express');
const router = express.Router();
const ServiceController = require('../controller/ServiceController');

/**
 * @openapi
 * /services:
 *   get:
 *     summary: Get all available services
 *     tags:
 *       - Services
 *     responses:
 *       200:
 *         description: List of all services
 */
router.get('/services', (req, res) => {
    ServiceController.getAllServices(req, res);
});

/**
 * @openapi
 * /services/{id}:
 *   get:
 *     summary: Get service details by ID
 *     tags:
 *       - Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       200:
 *         description: Service details fetched
 *       404:
 *         description: Service not found
 */
router.get('/services/:id', (req, res) => {
    ServiceController.getServiceById(req, res);
});

module.exports = router;


