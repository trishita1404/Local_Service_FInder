const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    customerEmail: {
      type: String,
      trim: true,
    },

    customerPhone: {
      type: String,
      trim: true,
    },

    providerServiceId: {
      type: String,
      required: false,
    },

    scheduledDate: {
      type: String,
      required: true,
    },

    scheduledTime: {
      type: String,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["cod", "online", "card", "upi", "wallet", "netbanking"],
      required: true,
    },

    paymentId: {
      type: String, // store razorpay payment id
    },

    orderId: {
      type: String, // store razorpay order id
    },

    totalAmount: {
      type: Number,
    },

    selectedServices: {
      type: Array,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "paid", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);


