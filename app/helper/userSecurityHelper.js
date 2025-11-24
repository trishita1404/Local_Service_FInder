/**
 * UserSecurityHelper.js
 * -----------------------------------------------
 * Handles password hashing, OTP generation, and OTP verification
 * for the User schema.
 *
 * Implements:
 *  Password Hashing (Security)
 *  OTP Generation & Verification (Email Verification)
 */

const bcrypt = require("bcryptjs");

class UserSecurityHelper {
  /**
   *  Hash password before saving the user document
   * @param {Object} userSchema - The Mongoose user schema
   */
  static applyHashing(userSchema) {
    userSchema.pre("save", async function (next) {
      try {
        if (!this.isModified("password")) return next();
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
      } catch (error) {
        console.error(" Password hashing failed:", error.message);
        next(error);
      }
    });
  }

  /**
   *  Add methods to compare password, generate OTP, verify OTP
   * @param {Object} userSchema - The Mongoose user schema
   */
  static applyMethods(userSchema) {
    // Compare entered password with hashed password
    userSchema.methods.comparePassword = async function (enteredPassword) {
      return await bcrypt.compare(enteredPassword, this.password);
    };

    // Generate a random 6-digit OTP (valid for 10 minutes)
    userSchema.methods.generateOtp = function () {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      this.otp = otp;
      this.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
      return otp;
    };

    // Verify OTP entered by user
    userSchema.methods.verifyOtp = function (enteredOtp) {
      const isValid = this.otp === enteredOtp && this.otpExpiresAt > Date.now();
      if (isValid) {
        this.isVerified = true;
        this.otp = undefined;
        this.otpExpiresAt = undefined;
      }
      return isValid;
    };
  }

  /**
   *  Initialize all middleware & methods together
   * @param {Object} userSchema - The Mongoose user schema
   */
  static initialize(userSchema) {
    this.applyHashing(userSchema);
    this.applyMethods(userSchema);
  }
}

module.exports = UserSecurityHelper;
