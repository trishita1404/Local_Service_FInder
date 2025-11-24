const mongoose = require("mongoose");
const config = require('./config'); // Import the central configuration file

const dbConnect = async () => {
  try {
    // Use the MONGO_URI from the imported config object
    const dbcon = await mongoose.connect(config.MONGODB_URL);
    
    // Mongoose connection event listeners for verbose logging
    mongoose.connection.on('connected', () => {
        console.log("Database Connected successfully to:", config.MONGODB_URL);
    });

    mongoose.connection.on('error', (err) => {
        console.error("Database connection error:", err);
    });

  } catch (error) {
    // Log the error and exit the process for robust failure handling (Requirement 14)
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = dbConnect;
