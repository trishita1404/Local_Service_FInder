const Booking = require("../model/Booking");
const Service = require("../model/Service");

class AdminBookingController {
  // LIST ALL BOOKINGS
  static async index(req, res) {
    try {
      const bookings = await Booking.find().sort({ createdAt: -1 });

      const services = await Service.find({}, "_id name");

      const serviceList = services.map(s => ({
        serviceId: s._id.toString(),
        name: s.name
      }));

      res.render("admin/bookings", {
        active: "bookings",
        bookings,
        services: serviceList
      });

    } catch (err) {
      console.error("Error loading bookings:", err);
      res.status(500).send("Internal Server Error");
    }
  }

  // VIEW A BOOKING
  static async view(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);
      if (!booking) return res.status(404).send("Booking not found");

      const service = await Service.findById(booking.providerServiceId);

      res.render("admin/booking-view", {
        active: "bookings",
        booking,
        service
      });

    } catch (err) {
      console.error("Error loading booking view:", err);
      res.status(500).send("Internal Server Error");
    }
  }

  // CANCEL BOOKING
  static async cancel(req, res) {
    try {
      await Booking.findByIdAndUpdate(req.params.id, { status: "cancelled" });
      res.redirect("/admin/bookings");
    } catch (err) {
      console.error("Error cancelling booking:", err);
      res.status(500).send("Internal Server Error");
    }
  }

  // DELETE BOOKING
  static async delete(req, res) {
    try {
      await Booking.findByIdAndDelete(req.params.id);
      res.redirect("/admin/bookings");
    } catch (err) {
      console.error("Error deleting booking:", err);
      res.status(500).send("Internal Server Error");
    }
  }
}

module.exports = AdminBookingController;
