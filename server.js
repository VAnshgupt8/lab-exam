const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const urlRoutes = require("./routes/urlRoutes");

const app = express();
app.use(express.json());

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/", urlRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));