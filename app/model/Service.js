const mongoose = require("mongoose");
const { v4: uuidv4 } = require('uuid');

const serviceSchema = new mongoose.Schema(
  {
     serviceId: {
      type: String,
      default: uuidv4,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: false,
    },

    subServices: [
      {
        // title: { type: String, required: true },
        description: { type: String,  required: true },
        price: { type: Number, required: true }
      }
    ]
  },
  { timestamps: true }
);
module.exports = mongoose.model("Service", serviceSchema);

