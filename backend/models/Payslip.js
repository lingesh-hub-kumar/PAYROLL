const mongoose = require("mongoose");

const payslipSchema = new mongoose.Schema({
  employeeId: String,
  month: String,
  year: Number,
  grossSalary: Number,
  totalDeductions: Number,
  lopDays: Number,
  lopAmount: Number,
  netSalary: Number,
  status: { type: String, default: "Generated" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payslip", payslipSchema);
