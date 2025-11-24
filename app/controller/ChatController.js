const Chat = require("../model/Chat");

module.exports = {
  async getChatPage(req, res) {
    res.render("chat", { title: "Chat Support" });
  },

  async getAdminChat(req, res) {
    res.render("admin/chat", {
      title: "Live Chat",
    });
  },
};

