const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  phone: String,
  email: String,
  linkedin: String
});

module.exports = mongoose.model("Contact", contactSchema);
