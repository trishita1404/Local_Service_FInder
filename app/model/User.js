const mongoose = require("mongoose");
const UserSecurityHelper = require("../helper/UserSecurityHelper");

const userSchema = new mongoose.Schema(
  {
    name: {
       type: String,
        required: true, 
        trim: true 
      },
    email: {
       type: String,
        required: true, 
        unique: true,
         lowercase: true 
        },
    password: {
       type: String,
        required: true, 
        minlength: 6 
      },
    contact: {
       type: String 
      },
    address: {
       type: String
       },
    role: {
       type: String, 
       enum: ["customer", "provider", "admin"], 
       default: "customer" 
      },
    otp: { 
      type: String
     },
    otpExpiresAt: { 
      type: Date
     },
    isVerified: {
       type: Boolean,
        default: false
       },
    refreshToken: {
       type: String 
      },
    createdAt: { 
      type: Date,
       default: Date.now 
      },
  },
  { timestamps: true }
);

// Apply password & OTP logic from helper
UserSecurityHelper.initialize(userSchema);

module.exports = mongoose.model("User", userSchema);
