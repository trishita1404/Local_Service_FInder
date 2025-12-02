const express = require("express");
const router = express.Router();
const ChatController = require("../controller/ChatController");

/**
 * @openapi
 * /chat:
 *   get:
 *     summary: Render user chat page
 *     tags:
 *       - Chat
 *     responses:
 *       200:
 *         description: User chat page rendered
 */
router.get("/chat", ChatController.getChatPage);

/**
 * @openapi
 * /admin/chat:
 *   get:
 *     summary: Render admin chat page
 *     tags:
 *       - Chat
 *     responses:
 *       200:
 *         description: Admin chat page rendered
 */
router.get("/admin/chat", ChatController.getAdminChat);

module.exports = router;

