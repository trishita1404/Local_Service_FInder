
const express = require("express");
const router = express.Router();

const FrontendController = require("../controller/FrontendController");
const ServiceController = require("../controller/ServiceController");

/**
 * @openapi
 * /:
 *   get:
 *     summary: Render home page
 *     tags:
 *       - Frontend Pages
 *     responses:
 *       200:
 *         description: Home page rendered
 */
router.get("/", FrontendController.renderHome);

/**
 * @openapi
 * /about:
 *   get:
 *     summary: Render about page
 *     tags:
 *       - Frontend Pages
 *     responses:
 *       200:
 *         description: About page rendered
 */
router.get("/about", FrontendController.renderAbout);

/**
 * @openapi
 * /services:
 *   get:
 *     summary: Render services listing page (all main services)
 *     tags:
 *       - Frontend Pages
 *     responses:
 *       200:
 *         description: Services page rendered
 */
router.get("/services", ServiceController.getAllServices);

/**
 * @openapi
 * /services/{id}:
 *   get:
 *     summary: Render dynamic service details page
 *     tags:
 *       - Frontend Pages
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       200:
 *         description: Service details page rendered
 *       404:
 *         description: Service not found
 */
router.get("/services/:id", ServiceController.getServiceById);

/**
 * @openapi
 * /contact:
 *   get:
 *     summary: Render contact page
 *     tags:
 *       - Frontend Pages
 *     responses:
 *       200:
 *         description: Contact page rendered
 */
router.get("/contact", FrontendController.renderContact);

module.exports = router;
