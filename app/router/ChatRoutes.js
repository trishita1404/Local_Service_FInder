const express = require("express");
const router = express.Router();
const ChatController = require("../controller/ChatController");

// User chat page
router.get("/chat", ChatController.getChatPage);

// Admin chat page (correct)
router.get("/admin/chat", ChatController.getAdminChat);

module.exports = router;
