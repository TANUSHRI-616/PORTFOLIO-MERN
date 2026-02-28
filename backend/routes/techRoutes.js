const express = require("express");
const { getTech } = require("../controllers/techController");

const router = express.Router();

router.get("/", getTech);

module.exports = router;
