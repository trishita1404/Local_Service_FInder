const cloudinary = require('cloudinary').v2; //v2 (modern API — easier syntax, uses Promises/async-await)
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Configure Cloudinary SDK
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Export for use across controllers (e.g. user profile picture, service icons, etc.)
module.exports = cloudinary;