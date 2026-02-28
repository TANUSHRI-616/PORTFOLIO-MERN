const mongoose = require("mongoose");

const techSchema = new mongoose.Schema({
  name: String,
  category: String, 
  icon: String
});

module.exports = mongoose.model("Tech", techSchema);
