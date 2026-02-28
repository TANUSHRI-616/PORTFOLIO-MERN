const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema({
  grade: String,
  institution: String,
  percent: String,
  year: String,
});

module.exports = mongoose.model("Education", educationSchema);
