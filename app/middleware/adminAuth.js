class AdminAuth {
  static async check(req, res, next) {
    try {
      // Check if admin is logged in via session
      if (!req.session.admin) {
        return res.redirect("/admin/login");
      }

      // You can also add JWT checks if you want
      // const token = req.cookies.token;
      // ...

      next();
    } catch (err) {
      console.error(err);
      return res.redirect("/admin/login");
    }
  }
}

module.exports = AdminAuth;


