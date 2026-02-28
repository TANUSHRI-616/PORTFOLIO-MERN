const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const techRoutes = require("./routes/techRoutes");
const educationRoutes = require("./routes/educationRoutes");
const projectRoutes = require("./routes/projectRoutes");
const internRoutes = require("./routes/internRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/tech", techRoutes);
app.use("/api/education", educationRoutes);
app.use("/api/project", projectRoutes);
app.use("/api/internship", internRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));
