const mongoose = require("mongoose");

module.exports = mongoose.model("Payroll",
  new mongoose.Schema({
    employeeId: String,
    month: String,
    grossSalary: Number,
    deductions: Number,
    netSalary: Number,
    status: { type: String, default: "Approved" }
  })
);