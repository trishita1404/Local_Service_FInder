//Implements: Requirement #2(Email verification), #9 (validation), #14 (Error Handling)
const User = require("../model/User");
const Booking = require("../model/Booking");
const Service = require("../model/Service");
const UserValidation = require("../middleware/userValidation");
const EmailHelper = require("../helper/EmailHelper");
const JwtHelper = require("../helper/JwtHelper");
const bcrypt = require("bcryptjs");

class UserController {
  // RENDER: Registration Page
  static renderRegisterPage(req, res) {
    res.render("users/register", { error: null });
  }

  // RENDER: OTP Page
  static renderVerifyOtpPage(req, res) {
    const { email } = req.query;
    res.render("users/verifyOtp", { email, error: null });
  }

  // RENDER: Success Page
  static renderSuccessPage(req, res) {
    const { name } = req.query;
    res.render("users/success", { name });
  }

  // RENDER: Login Page
  static renderLoginPage(req, res) {
    res.render("users/login", { error: null });
  }

  // REGISTER USER
  static async registerUser(req, res) {
    try {
      const { error } = UserValidation.signup(req.body);
      if (error) {
        return res.status(400).render("users/register", {
          error: error.details.map((d) => d.message).join(", "),
        });
      }

      const { name, email, password, contact, address, role } = req.body;
      let user = await User.findOne({ email });
      if (user) {
        return res.status(400).render("users/register", {
          error: "User already exists!",
        });
      }

      user = new User({ name, email, password, contact, address, role });
      const otp = user.generateOtp();
      await user.save();

      const emailHelper = new EmailHelper();
      await emailHelper.sendOtp(email, otp);

      res.redirect(`/user/verify-otp?email=${email}`);
    } catch (err) {
      console.error("Registration error:", err.message);
      res.status(500).render("users/register", { error: "Internal Server Error" });
    }
  }

  // VERIFY OTP
  static async verifyOtp(req, res) {
    try {
      const { error } = UserValidation.verifyOtp(req.body);
      if (error) {
        return res.status(400).render("users/verifyOtp", {
          email: req.body.email,
          error: error.details.map((d) => d.message).join(", "),
        });
      }

      const { email, otp } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).render("users/verifyOtp", { email, error: "User not found!" });
      }

      const isValid = user.verifyOtp(otp);
      if (!isValid) {
        return res.status(400).render("users/verifyOtp", { email, error: "Invalid or expired OTP!" });
      }

      await user.save();
      res.redirect(`/user/login`);
    } catch (err) {
      console.error("OTP Verification error:", err.message);
      res.status(500).render("users/verifyOtp", { email: req.body.email, error: "Something went wrong!" });
    }
  }

  // LOGIN USER
  static async loginUser(req, res) {
  try {
    const { error } = UserValidation.login(req.body);
    if (error) {
      return res.status(400).render("users/login", {
        error: error.details.map((d) => d.message).join(", "),
      });
    }

    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).render("users/login", { error: "User not found!" });
    }

    if (!user.isVerified) {
      return res.status(401).render("users/login", { error: "Email not verified!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).render("users/login", { error: "Invalid credentials!" });
    }

    // Store user in session for navbar visibility
    req.session.user = {
      _id: user._id,
      name: user.name,
      email: user.email,
      profileImage: user.profileImage || null,
    };

    // Optionally, set your JWT cookies if you need them
    const accessToken = JwtHelper.generateAccessToken(user);
    const refreshToken = JwtHelper.generateRefreshToken(user);
    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("accessToken", accessToken, { httpOnly: true, secure: false, maxAge: 15 * 60 * 1000 });
    res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 });

    res.redirect("/"); // after login this is redirect to the home page and showing my bookings
  } catch (err) {
    console.error("Login error details:", err);
    res.status(500).render("users/login", { error: err.message || "Internal Server Error" });
  }
}


  // DASHBOARD (Unified Profile Page)
static async renderDashboard(req, res) {
  try {
    const userSession = req.session.user;
    if (!userSession) {
      return res.redirect("/user/login");
    }

    // Fetch latest user data from DB
    const user = await User.findById(userSession._id);
    if (!user) {
      req.session.destroy();
      return res.redirect("/user/login");
    }

    // Fetch user's bookings
    const bookings = await Booking.find({ userId: user._id }).sort({ createdAt: -1 });

    // ✅ Render dashboard.ejs instead of profile.ejs
    return res.render("users/dashboard", { user, bookings });
  } catch (err) {
    console.error("Dashboard error:", err);
    return res.status(500).render("users/login", { error: "Something went wrong!" });
  }
}

  //  RENDER EDIT PROFILE PAGE
  static async renderEditProfile(req, res) {
    try {
      const { email } = req.query; // user email from dashboard link
      const user = await User.findOne({ email });

      if (!user) {
        return res.status(404).render("errors/404", { message: "User not found!" });
      }

      res.render("users/editProfile", {
        user,
        success: null,
        error: null,
        page: "edit-profile",
      });
    } catch (err) {
      console.error("Render Edit Profile Error:", err.message);
      res.status(500).render("errors/500", { message: "Something went wrong!" });
    }
  }


  // Update Profile (AJAX + Normal Support)
static async updateProfile(req, res) {
  try {
    const { id } = req.params;
    const { name, contact, address } = req.body;

    const user = await User.findById(id);
    if (!user) {
      if (req.xhr || req.headers.accept.includes("application/json")) {
        return res.status(404).json({ success: false, message: "User not found!" });
      }
      return res.status(404).render("errors/404", { message: "User not found!" });
    }

    // Update user fields
    user.name = name || user.name;
    user.contact = contact || user.contact;
    user.address = address || user.address;

    // If image uploaded
    if (req.file) {
      user.profileImage = `/uploads/${req.file.filename}`;
    }

    await user.save();

    // If AJAX request
    if (req.xhr || req.headers.accept.includes("application/json")) {
      return res.json({
        success: true,
        message: "Profile updated successfully!",
        user: {
          name: user.name,
          contact: user.contact,
          address: user.address,
          profileImage: user.profileImage,
        },
      });
    }

    // If normal form
    res.render("users/editProfile", { user, success: "Profile updated successfully!", error: null });
  } catch (err) {
    console.error("Profile Update Error:", err.message);

    if (req.xhr || req.headers.accept.includes("application/json")) {
      return res.status(500).json({ success: false, message: "Something went wrong!" });
    }

    res.status(500).render("users/editProfile", {
      user: null,
      error: "Something went wrong!",
      success: null,
    });
  }
}

}

module.exports = UserController; 
 