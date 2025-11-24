const express = require("express");
const router = express.Router();

const AdminBookingController = require("../controller/AdminBookingController");

// GET all bookings
router.get("/", AdminBookingController.index);

// View a single booking
router.get("/view/:id", AdminBookingController.view);

// Cancel booking
router.get("/cancel/:id", AdminBookingController.cancel);

// Delete booking
router.get("/delete/:id", AdminBookingController.delete);

module.exports = router;
