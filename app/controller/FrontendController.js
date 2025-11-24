class FrontendController {
  // Home page
  static async renderHome(req, res) {
    try {
      res.render("home");
    } catch (err) {
      console.error("Error rendering home page:", err.message);
      res.status(500).render("error", { message: "Something went wrong!" });
    }
  }

  // About page
  static async renderAbout(req, res) {
    try {
      res.render("about");
    } catch (err) {
      console.error("Error rendering about page:", err.message);
      res.status(500).render("error", { message: "Something went wrong!" });
    }
  }

  // Contact page
  static async renderContact(req, res) {
    try {
      res.render("contact");
    } catch (err) {
      console.error("Error rendering contact page:", err.message);
      res.status(500).render("error", { message: "Something went wrong!" });
    }
  }
}

module.exports = FrontendController;
