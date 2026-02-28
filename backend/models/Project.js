const mongoose = require("mongoose");

const projectSchema=new mongoose.Schema({
  name: String,
  program: String,
  month: String
});

module.exports = mongoose.model("Project", projectSchema);