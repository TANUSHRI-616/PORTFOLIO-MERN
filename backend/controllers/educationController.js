const Education = require("../models/Education");

const getEducation = async (req, res) => {
  try {
    const data = await Education.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getEducation };
