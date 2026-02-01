const express = require("express");
const Attendance = require("../models/Attendance");
const router = express.Router();

router.post("/add", async (req, res) => {
  await new Attendance(req.body).save();
  res.send("Attendance added");
});

module.exports = router;