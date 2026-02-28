const Project=require ("../models/Project");

const getProject = async (req, res) => {
  try {
    const pro = await Project.find();
    res.json(pro);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProject };