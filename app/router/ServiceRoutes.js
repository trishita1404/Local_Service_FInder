
const express = require('express');
const router = express.Router();
const ServiceController = require('../controller/ServiceController');

// Get all services (Frontend Services Page)
router.get('/services', (req, res) => {
    ServiceController.getAllServices(req, res);
});

// Get single service details (Dynamic Service Details Page)
router.get('/services/:id', (req, res) => {
    ServiceController.getServiceById(req, res);
});

module.exports = router;

