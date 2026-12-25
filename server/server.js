const express = require("express");
const authRoutes = require("../routes/authRoutes");
const programRoutes = require("../routes/programRoutes");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Bug Bounty Tracker API is running"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/programs", programRoutes);

module.exports = app;;