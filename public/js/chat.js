// Public/js/chat.js
document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  // Register as user
  socket.emit("register", { role: "user", name: "Guest User" });

  // DOM elements
  const chatBtn = document.getElementById("chat-btn");
  const chatWindow = document.getElementById("chat-window");
  const chatInput = document.getElementById("chat-input");
  const chatBody = document.getElementById("chat-body");
  const sendBtn = document.getElementById("send-btn");

  // Toggle chat window
  chatBtn.addEventListener("click", () => {
    if (!chatWindow) return;
    chatWindow.style.display =
      chatWindow.style.display === "flex" ? "none" : "flex";
    chatWindow.style.flexDirection = "column"; // ensure proper layout
  });

  // Close chat window if clicking outside
  document.addEventListener("click", (e) => {
    if (
      chatWindow.style.display === "flex" &&
      !chatWindow.contains(e.target) &&
      e.target !== chatBtn
    ) {
      chatWindow.style.display = "none";
    }
  });

  // Send message on button click or Enter
  sendBtn.addEventListener("click", sendMessage);
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Emit user message to server
    socket.emit("chat:send", { text, timestamp: new Date() });

    // Show in user chat
    appendMessage(text, "chat-user");
    chatInput.value = "";
  }

  // Append message to chat body
  function appendMessage(text, type) {
    const msg = document.createElement("div");
    msg.classList.add("chat-message", type);
    msg.style.margin = "5px 0";
    msg.innerText = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  // Receive messages from bot or admin
  socket.on("chat:message", (msg) => {
    let type = "chat-user";

    if (msg.from === "SERVPRO Bot") type = "chat-bot";
    else if (msg.from === "Admin") type = "chat-admin";

    appendMessage(`${msg.from}: ${msg.text}`, type);
  });
});
