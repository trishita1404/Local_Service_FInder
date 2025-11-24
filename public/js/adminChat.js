// Public/js/adminChat.js
document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  // Register as admin
  socket.emit("register", { role: "admin", name: "Admin" });

  // DOM elements
  const userList = document.getElementById("user-list");
  const chatBox = document.getElementById("admin-chat-box");
  const adminInput = document.getElementById("admin-input");
  const adminSendBtn = document.getElementById("admin-send");

  // Store all connected users (socket IDs)
  let connectedUsers = [];

  // New user appears
  socket.on("presence:user", (user) => {
    connectedUsers.push(user.socketId);

    const li = document.createElement("li");
    li.textContent = user.meta?.name || user.socketId;
    li.dataset.socket = user.socketId;
    userList.appendChild(li);
  });

  // User disconnected
  socket.on("presence:disconnect", (id) => {
    connectedUsers = connectedUsers.filter((sock) => sock !== id);

    const listItems = userList.querySelectorAll("li");
    listItems.forEach((li) => {
      if (li.dataset.socket === id) li.remove();
    });
  });

  // Receive messages from users
  socket.on("chat:message", (msg) => {
    const div = document.createElement("div");
    div.classList.add("chat-line");
    div.style.margin = "5px 0";
    div.innerHTML = `<strong>${msg.from}:</strong> ${msg.text}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  });

  // Send message to all users
  adminSendBtn.addEventListener("click", sendAdminMessage);
  adminInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendAdminMessage();
  });

  function sendAdminMessage() {
    const text = adminInput.value.trim();
    if (!text) return;

    // Emit message to server
    socket.emit("chat:admin:send", {
      text,
      from: "Admin",
      timestamp: new Date(),
      toSocket: null, // null means send to all users
    });

    // Show message in admin chat
    const div = document.createElement("div");
    div.classList.add("chat-line", "admin");
    div.style.textAlign = "right";
    div.style.color = "green";
    div.innerHTML = `<strong>You:</strong> ${text}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;

    adminInput.value = "";
  }
});

