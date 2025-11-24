const express = require("express");
const router = express.Router();
const BookingController = require("../controller/BookingController");
const authMiddleware = require("../middleware/auth")

// Booking form
router.get("/form/:serviceId/:subId", BookingController.loadBookingForm);

// Create booking
router.post("/create", BookingController.createBooking);

// Load fake payment page
router.get("/:id", BookingController.loadPaymentPage);

// Confirm fake payment
router.post("/confirm/:id", BookingController.confirmPayment);

// Payment success page
router.get('/payment/success/:id', BookingController.paymentSuccess);

// My Bookings page
router.get("/my-bookings", authMiddleware, BookingController.getUserBookings);

module.exports = router;
