const express = require("express");
const { getProject } = require("../controllers/projController");

const router = express.Router();

router.get("/", getProject);

module.exports = router;