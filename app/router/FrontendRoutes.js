
const express = require("express");
const router = express.Router();

const FrontendController = require("../controller/FrontendController");
const ServiceController = require("../controller/ServiceController");

// Home page
router.get("/", FrontendController.renderHome);

// About page
router.get("/about", FrontendController.renderAbout);

// Services page (shows all main services)
router.get("/services", ServiceController.getAllServices);

// Dynamic service details page
router.get("/services/:id", ServiceController.getServiceById);

// Contact page
router.get("/contact", FrontendController.renderContact);

module.exports = router;
