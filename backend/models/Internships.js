const mongoose = require("mongoose");

const internSchema=new mongoose.Schema({
  comp: String,
  Domain: String,
  Duration: String
});

module.exports = mongoose.model("Internships", internSchema);