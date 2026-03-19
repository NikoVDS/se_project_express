const mongoose = require("mongoose");
const validator = require("validator"); // In addition to being installed, the validator also needs to be imported in the file.

const clothingItemSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 30 },
  weather: { type: String, required: true, enum: ["hot", "warm", "cold"] },
  imageUrl: {
    type: String,
    required: true,
    validate: {
      validator(value) {
        return validator.isURL(value);
      }, // This validator was actually installed using an NPM package.
      message: "You must enter a valid URL",
    },
  },
  // owner: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  // likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user", default: [] }],
  // createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("item", clothingItemSchema);
