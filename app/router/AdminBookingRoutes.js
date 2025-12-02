const express = require("express");
const router = express.Router();

const AdminBookingController = require("../controller/AdminBookingController");

/**
 * @openapi
 * /admin/bookings:
 *   get:
 *     summary: Get all bookings (Admin)
 *     tags:
 *       - Admin Bookings
 *     responses:
 *       200:
 *         description: List of all bookings returned
 */
router.get("/", AdminBookingController.index);

/**
 * @openapi
 * /admin/bookings/view/{id}:
 *   get:
 *     summary: View a single booking (Admin)
 *     tags:
 *       - Admin Bookings
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking details returned
 *       404:
 *         description: Booking not found
 */
router.get("/view/:id", AdminBookingController.view);

/**
 * @openapi
 * /admin/bookings/cancel/{id}:
 *   get:
 *     summary: Cancel a booking (Admin)
 *     tags:
 *       - Admin Bookings
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking cancelled successfully
 */
router.get("/cancel/:id", AdminBookingController.cancel);

/**
 * @openapi
 * /admin/bookings/delete/{id}:
 *   get:
 *     summary: Delete a booking (Admin)
 *     tags:
 *       - Admin Bookings
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking deleted successfully
 */
router.get("/delete/:id", AdminBookingController.delete);

module.exports = router;

