const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const path = require("path");

const options = {
  definition: {
    openapi: "3.0.0", // Must be valid
    info: {
      title: "SERVPRO API Documentation",
      version: "1.0.0",
      description: "Auto-generated API docs from JSDoc comments",
    },
    servers: [
      {
        url: "http://localhost:3001", // Update if your port differs
        description: "Local server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: [
    path.join(__dirname, "../router/AdminAuthRoutes.js"),
    path.join(__dirname, "../router/AdminBookingRoutes.js"),
    path.join(__dirname, "../router/AdminRoutes.js"),
    path.join(__dirname, "../router/AdminServiceRoutes.js"),
    path.join(__dirname, "../router/BookingRoutes.js"),
    path.join(__dirname, "../router/ChatRoutes.js"),
    path.join(__dirname, "../router/FrontendRoutes.js"),
    path.join(__dirname, "../router/ServiceRoutes.js"),
    path.join(__dirname, "../router/UserRoutes.js"),
  ],
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app, route = "/api-docs") {
  // Swagger UI
  app.use(route, swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // Raw JSON spec
  app.get("/swagger.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });
}

module.exports = setupSwagger;

