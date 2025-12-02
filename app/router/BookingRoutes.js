const express = require("express");
const router = express.Router();
const BookingController = require("../controller/BookingController");
const authMiddleware = require("../middleware/auth");

/**
 * @openapi
 * /booking/form/{serviceId}/{subId}:
 *   get:
 *     summary: Load booking form for a service and sub-service
 *     tags:
 *       - Booking
 *     parameters:
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *       - in: path
 *         name: subId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sub-service ID
 *     responses:
 *       200:
 *         description: Booking form loaded
 */
router.get("/form/:serviceId/:subId", BookingController.loadBookingForm);

/**
 * @openapi
 * /booking/create:
 *   post:
 *     summary: Create a new booking
 *     tags:
 *       - Booking
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Booking created successfully
 */
router.post("/create", authMiddleware, BookingController.createBooking);

/**
 * @openapi
 * /booking/my-bookings:
 *   get:
 *     summary: Get logged-in user's bookings
 *     tags:
 *       - Booking
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's bookings
 */
router.get("/my-bookings", authMiddleware, BookingController.getUserBookings);

/**
 * @openapi
 * /booking/payment/success/{id}:
 *   get:
 *     summary: Display payment success page
 *     tags:
 *       - Booking
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Payment success page rendered
 */
router.get('/payment/success/:id', BookingController.paymentSuccess);

/**
 * @openapi
 * /booking/confirm/{id}:
 *   post:
 *     summary: Confirm fake payment for a booking
 *     tags:
 *       - Booking
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Payment confirmed
 */
router.post("/confirm/:id", BookingController.confirmPayment);

/**
 * @openapi
 * /booking/{id}:
 *   get:
 *     summary: Load fake payment page
 *     tags:
 *       - Booking
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Payment page loaded
 */
router.get("/:id", BookingController.loadPaymentPage);

module.exports = router;

