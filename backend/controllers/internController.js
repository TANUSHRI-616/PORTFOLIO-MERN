const Internship=require ("../models/Internships");

const getIntern = async (req, res) => {
  try {
    const intern = await Internship.find();
    res.json(intern);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getIntern };