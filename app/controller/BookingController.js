const User = require("../model/User");
const Booking = require("../model/Booking");
const Service = require("../model/Service");

class BookingController {
  constructor() {
    // Bind methods
    this.loadBookingForm = this.loadBookingForm.bind(this);
    this.createBooking = this.createBooking.bind(this);
    this.loadPaymentPage = this.loadPaymentPage.bind(this);
    this.confirmPayment = this.confirmPayment.bind(this);
  }

  // Load booking form page
  async loadBookingForm(req, res) {
    try {
      const { serviceId, subId } = req.params;
      const service = await Service.findById(serviceId);
      if (!service) return res.status(404).send("Service not found");

      const subService = service.subServices.id(subId);
      if (!subService) return res.status(404).send("Sub-service not found");

      res.render("users/bookingForm", { service, subService });
    } catch (err) {
      console.error(err);
      res.status(500).send("Server error");
    }
  }

  // Create booking (fake payment)
  async createBooking(req, res) {
    try {
      const {
        customerName,
        customerEmail,
        customerPhone,
        scheduledDate,
        scheduledTime,
        paymentMethod,
        providerServiceId,
        selectedServices,
        totalAmount,
      } = req.body;

      if (!customerName || !scheduledDate || !scheduledTime || !paymentMethod || !totalAmount) {
        return res.status(400).send("All fields required");
      }
      const id = req?.user?.id
      console.log("id", id)
      const booking = await Booking.create({
         userId:req.user.id,
        customerName,
        customerEmail,
        customerPhone,
        providerServiceId,
        scheduledDate,
        scheduledTime,
        paymentMethod,
        totalAmount,
        selectedServices, 
        status: "pending", // initially pending
      });

      // Redirect to fake payment page
      res.redirect(`/booking/${booking._id}`);
    } catch (err) {
      console.error(err);
      res.status(500).send("Server error");
    }
  }

  // Load payment page (fake)
  async loadPaymentPage(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);
      if (!booking) return res.status(404).send("Booking not found");

      // Render fake payment page with flash messages
      res.render("users/paymentPage", { booking, messages: req.flash() });
    } catch (err) {
      console.error(err);
      res.status(500).send("Server error");
    }
  }

  // Confirm payment (fake)
 
async confirmPayment(req, res) {
  try {
    const bookingId = req.params.id;
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      req.flash("error_msg", "Booking not found");
      return res.redirect("/");
    }

    // update status
    booking.status = "confirmed";
    await booking.save();

    // Send email
    const EmailHelper = require("../helper/EmailHelper");
    const email = new EmailHelper();
    await email.sendBookingConfirmation(booking.customerEmail, booking);

    req.flash("success_msg", "Your booking is confirmed!");
    res.redirect(`/booking/payment/success/${booking._id}`);

  } catch (err) {
    console.error(err);
    req.flash("error_msg", "Something went wrong. Please try again.");
    res.redirect("/");
  }
}


// Payment Success Page
async paymentSuccess(req, res) {
  try {
    const bookingId = req.params.id;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).send("Booking not found");
    }

    res.render("users/paymentSuccess", { booking });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
}




// GET all bookings for the logged-in user
async getUserBookings(req, res) {
  try {
    const userEmail = req?.user?.email;
    // const id = req.user.id
    const user = await User.findOne({ email: userEmail });
    if (!user) return res.redirect("/user/login");

    const bookings = await Booking.find({ userId: user._id })
      .sort({ createdAt: -1 });

      console.log("Booking", bookings)

    
    res.render("users/myBookings", {
      bookings: bookings,
      user,
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
}


}

module.exports = new BookingController();
