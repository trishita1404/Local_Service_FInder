// UserValidation Class using Joi  Implements: Requirement #9 (Input Validation)

const Joi = require("joi");

class UserValidation {
  //  Validate Signup Data
  static signup(data) {
    const schema = Joi.object({
      name: Joi.string().min(3).max(50).required().messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 3 characters long",
      }),
      email: Joi.string().email().required().messages({
        "string.empty": "Email is required",
        "string.email": "Enter a valid email address",
      }),
      password: Joi.string().min(6).max(30).required().messages({
        "string.empty": "Password is required",
        "string.min": "Password must be at least 6 characters long",
      }),
      contact: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .required()
        .messages({
          "string.empty": "Contact number is required",
          "string.pattern.base": "Contact must be 10 digits",
        }),
      address: Joi.string().required().messages({
        "string.empty": "Address is required",
      }),
      role: Joi.string().valid("customer", "provider").default("customer"),
    });

    return schema.validate(data, { abortEarly: false });
  }

  //  Validate Login Data
  static login(data) {
    const schema = Joi.object({
      email: Joi.string().email().required().messages({
        "string.empty": "Email is required",
        "string.email": "Invalid email format",
      }),
      password: Joi.string().required().messages({
        "string.empty": "Password is required",
      }),
    });

    return schema.validate(data, { abortEarly: false });
  }

  //  Validate OTP Verification
  static verifyOtp(data) {
    const schema = Joi.object({
      email: Joi.string().email().required().messages({
        "string.empty": "Email is required",
      }),
      otp: Joi.string().length(6).required().messages({
        "string.empty": "OTP is required",
        "string.length": "OTP must be exactly 6 digits",
      }),
    });

    return schema.validate(data, { abortEarly: false });
  }
}

module.exports = UserValidation;
