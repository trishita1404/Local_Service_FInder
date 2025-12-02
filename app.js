const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const http = require("http"); 


const config = require("./app/config/config");
const dbConnect = require("./app/config/dbConnect");


// routers
const userRoutes = require("./app/router/UserRoutes");
const FrontendRoutes = require("./app/router/FrontendRoutes");
const bookingRoutes = require("./app/router/BookingRoutes");
const adminRoutes = require("./app/router/AdminRoutes");
const adminServiceRoutes = require('./app/router/AdminServiceRoutes');
const adminBookingRoutes = require("./app/router/AdminBookingRoutes");
const adminAuthRoutes = require("./app/router/AdminAuthRoutes");
const ChatRoutes = require("./app/router/ChatRoutes");


// admin seeder
const createAdminIfNotExists = require("./app/config/adminSeed");

//Swagger Import
const swaggerUi = require("swagger-ui-express");
const setupSwagger = require("./app/config/swagger");
const app = express();


// DATABASE CONNECT

dbConnect()
  .then(() => {
    console.log("DB Connected");
    createAdminIfNotExists();
    // seedServices();
  })
  .catch((err) => {
    console.error("DB connect error:", err);
  });


// EXPRESS SETTINGS

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https://res.cloudinary.com"],
    },
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// static
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// session + flash
app.use(
  session({
    secret: process.env.SESSION_SECRET || "my_super_secret_key_12345",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      sameSite: "lax",
      maxAge: 24 * 3600 * 1000,
    },
  })
);
app.use(flash());

// globals
app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  res.locals.error = req.flash("error");
  res.locals.user = req.session.user || null;
  next();
});

// security + logs
// app.use(helmet());
app.use(morgan("dev"));

// rate limit
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
});
app.use(limiter);


// ROUTES

app.get("/", (req, res) => {
  res.render("home");
});


app.use("/booking", bookingRoutes);
app.use("/", FrontendRoutes);
app.use("/user", userRoutes);
app.use("/admin", adminAuthRoutes);
app.use('/admin/services', adminServiceRoutes);
app.use("/admin/bookings", adminBookingRoutes);
app.use("/admin", adminRoutes);
app.use("/", ChatRoutes);
//Swagger Route
setupSwagger(app, "/api-docs");



//  ERROR HANDLER

app.use((err, req, res, next) => {
  console.error("Error:", err.stack || err);

  if (req.xhr || req.headers.accept?.includes("json")) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }

  res.status(500).render("error", {
    title: "Error",
    message: "Something went wrong!",
    error: err.message || err,
  });
});

// =========================================================
//      SOCKET.IO INTEGRATION + CHATBOT + ADMIN CHAT
// =========================================================
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

// Store all connected users (only users, not admin)
const connectedUsers = new Map();

// BOT replies
const BOT_RESPONSES = [
  "Hi — thanks for contacting SERVPRO. How can I help you today?",
  "Sorry, an agent isn't available right now. Can you describe the issue?",
  "Thanks — we'll get back to you shortly.",
];

function pickBotReply(text) {
  text = (text || "").toLowerCase();

  if (text.includes("price") || text.includes("cost")) {
    return "Prices vary by service — please tell us which service you need and your location.";
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! How can I assist you today?";
  }

  return BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];
}

// =========================================================
// SOCKET.IO HANDLER
// =========================================================
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  // ------------------------------
  // REGISTER USER OR ADMIN
  // ------------------------------
  socket.on("register", (meta) => {
    socket.data.meta = meta || {};

    if (meta.role === "admin") {
      socket.join("admins");
      console.log("Admin joined:", socket.id);
      return;
    }

    if (meta.role === "user") {
      connectedUsers.set(socket.id, socket);

      // Notify admins about new user
      io.to("admins").emit("presence:user", {
        socketId: socket.id,
        meta: meta,
      });

      console.log("User registered:", socket.id);
    }
  });

  // ------------------------------
  // USER SENDS MESSAGE
  // ------------------------------
  socket.on("chat:send", (msg) => {
    const admins = io.sockets.adapter.rooms.get("admins");

    if (admins && admins.size > 0) {
      io.to("admins").emit("chat:message", {
        ...msg,
        socketId: socket.id,
        from: socket.data.meta?.name || "User",
      });
    } else {
      // BOT auto reply
      const reply = pickBotReply(msg.text);
      setTimeout(() => {
        socket.emit("chat:message", {
          text: reply,
          from: "SERVPRO Bot",
          timestamp: new Date(),
        });
      }, 600);
    }
  });

  // ------------------------------
  // ADMIN SENDS MESSAGE
  // ------------------------------
  socket.on("chat:admin:send", (msg) => {
    if (msg.toSocket) {
      // Send to specific user if provided
      io.to(msg.toSocket).emit("chat:message", {
        text: msg.text,
        from: "Admin",
        timestamp: msg.timestamp,
      });
    } else {
      // Send to all connected users
      connectedUsers.forEach((userSocket) => {
        io.to(userSocket.id).emit("chat:message", {
          text: msg.text,
          from: "Admin",
          timestamp: msg.timestamp,
        });
      });
    }

    console.log("Admin message sent:", msg.text);
  });

  // ------------------------------
  // DISCONNECT
  // ------------------------------
  socket.on("disconnect", () => {
    connectedUsers.delete(socket.id);

    io.to("admins").emit("presence:disconnect", socket.id);

    console.log("Socket disconnected:", socket.id);
  });
});


// =========================================================
// START SERVER
// =========================================================
const PORT = config.PORT || process.env.PORT || 3001;
server.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
