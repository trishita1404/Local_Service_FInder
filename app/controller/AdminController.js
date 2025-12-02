const User = require("../model/User");
const Service = require("../model/Service");
const Booking = require("../model/Booking");

class AdminController {
  // Dashboard
  async dashboard(req, res) {
    try {
      const users = await User.find();
      const services = await Service.find();
      const bookings = await Booking.find();
      const adminName = req.session.admin.email;

      // Pass counts explicitly
    const usersCount = users.length;
    const servicesCount = services.length;
    const bookingsCount = bookings.length;

      res.render("admin/dashboard", {
      users,
      services,
      bookings,
      usersCount,
      servicesCount,
      bookingsCount,
      active: "dashboard",
      adminName,
      });
    } catch (err) {
      console.error("Dashboard error:", err.message);
      res.status(500).send(err.message);
    }
  }

  // Users
  async users(req, res) {
    try {
      const users = await User.find();
      const adminName = req.session.admin.email;
      res.render("admin/users", { users, active: "users", adminName });
    } catch (err) {
      console.error("Users error:", err.message);
      res.status(500).send(err.message);
    }
  }

  async viewUser(req, res) {
    try {
      const user = await User.findById(req.params.id);
      const adminName = req.session.admin.email;
      res.render("admin/viewUser", { user, active: "users", adminName });
    } catch (err) {
      console.error("ViewUser error:", err.message);
      res.status(500).send(err.message);
    }
  }

  async editUser(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.redirect("/admin/users");
      const adminName = req.session.admin.email;
      res.render("admin/editUser", { user, active: "users", adminName });
    } catch (err) {
      console.error("EditUser error:", err.message);
      res.status(500).send(err.message);
    }
  }

  async updateUser(req, res) {
    try {
      const { name, email, contact, address, role, isVerified } = req.body;
      await User.findByIdAndUpdate(req.params.id, {
        name,
        email,
        contact,
        address,
        role,
        isVerified: isVerified === "true",
      });
      res.redirect("/admin/users");
    } catch (err) {
      console.error("UpdateUser error:", err.message);
      res.status(500).send(err.message);
    }
  }

  async deleteUser(req, res) {
    try {
      await User.findByIdAndDelete(req.params.id);
      res.redirect("/admin/users");
    } catch (err) {
      console.error("DeleteUser error:", err.message);
      res.status(500).send(err.message);
    }
  }

  // Services
  async services(req, res) {
    try {
      const services = await Service.find();
      const adminName = req.session.admin.email;
      res.render("admin/services", { services, active: "services", adminName });
    } catch (err) {
      console.error("Services error:", err.message);
      req.flash("error_msg", "Cannot fetch services");
      res.redirect("/admin/dashboard");
    }
  }

  async addService(req, res) {
    try {
      const { serviceId, name, description, icon, image } = req.body;

      const service = new Service({
        serviceId,
        name,
        description,
        icon: icon || null,
        image: image || null,
      });

      await service.save();
      req.flash("success_msg", "Service added successfully!");
      res.redirect("/admin/services");
    } catch (err) {
      console.error("AddService error:", err.message);
      req.flash("error_msg", "Failed to add service");
      res.redirect("/admin/services");
    }
  }

  async deleteService(req, res) {
    try {
      await Service.findByIdAndDelete(req.params.id);
      req.flash("success_msg", "Service deleted successfully!");
      res.redirect("/admin/services");
    } catch (err) {
      console.error("DeleteService error:", err.message);
      req.flash("error_msg", "Failed to delete service");
      res.redirect("/admin/services");
    }
  }

  // Bookings
  async bookings(req, res) {
    try {
      const bookings = await Booking.find().populate("userId");
      const services = await Service.find();
      const adminName = req.session.admin.email;
      res.render("admin/bookings", { bookings, services, active: "bookings", adminName });
    } catch (err) {
      console.error("Bookings error:", err.message);
      res.status(500).send(err.message);
    }
  }

  async viewBooking(req, res) {
    try {
      const booking = await Booking.findById(req.params.id).populate("userId");
      const services = await Service.find();
      const adminName = req.session.admin.email;
      res.render("admin/viewBooking", { booking, services, active: "bookings", adminName });
    } catch (err) {
      console.error("ViewBooking error:", err.message);
      res.status(500).send(err.message);
    }
  }

  async cancelBooking(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);
      if (!booking) return res.redirect("/admin/bookings");
      if (booking.status !== "cancelled") {
        booking.status = "cancelled";
        await booking.save();
      }
      res.redirect("/admin/bookings");
    } catch (err) {
      console.error("CancelBooking error:", err.message);
      res.status(500).send(err.message);
    }
  }

  async deleteBooking(req, res) {
    try {
      await Booking.findByIdAndDelete(req.params.id);
      res.redirect("/admin/bookings");
    } catch (err) {
      console.error("DeleteBooking error:", err.message);
      res.status(500).send(err.message);
    }
  }
}

module.exports = new AdminController();