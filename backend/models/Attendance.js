const mongoose = require("mongoose");

module.exports = mongoose.model("Attendance",
  new mongoose.Schema({
    employeeId: String,
    totalDays: Number,
    presentDays: Number,
    overtimeHours: Number
  })
);
