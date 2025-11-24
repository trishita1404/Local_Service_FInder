// app/controller/AuthController.js
class AuthController {
  // Admin login page
  static adminLoginPage(req, res) {
    res.render("admin/login", { error: null });
  }

  // Admin login submit
  static adminLogin(req, res) {
    const { email, password } = req.body;

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      req.session.admin = { email };
      return res.redirect("/admin/dashboard");
    } else {
      return res.render("admin/login", { error: "Invalid email or password" });
    }
  }

  // Admin logout
  static adminLogout(req, res) {
    req.session.destroy();
    res.redirect("/admin/login");
  }
}

module.exports = AuthController;

