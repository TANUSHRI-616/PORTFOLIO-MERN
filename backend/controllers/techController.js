const Tech = require("../models/Tech");

const getTech = async (req, res) => {
  try {
    const tech = await Tech.find();
    res.json(tech);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTech };
