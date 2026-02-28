const Contact=require ("../models/Contact");

const getContact = async (req, res) => {
  try {
    const cont = await Contact.find();
    res.json(cont);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getContact };