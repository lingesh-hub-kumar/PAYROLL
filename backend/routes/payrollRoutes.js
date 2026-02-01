const express = require("express");
const Salary = require("../models/SalaryStructure");
const Attendance = require("../models/Attendance");
const Payroll = require("../models/Payroll");
const router = express.Router();

router.post("/run/:id", async (req, res) => {
  const s = await Salary.findOne({ employeeId: req.params.id });
  const a = await Attendance.findOne({ employeeId: req.params.id });

  const perDay = (s.basic + s.hra + s.allowance) / a.totalDays;
  const lop = (a.totalDays - a.presentDays) * perDay;
  const overtime = a.overtimeHours * 200;

  const gross = s.basic + s.hra + s.allowance - lop + overtime;
  const deductions = s.pf + s.esi + s.tax;
  const net = gross - deductions;

  const payroll = await new Payroll({
    employeeId: req.params.id,
    month: "January",
    grossSalary: gross,
    deductions,
    netSalary: net
  }).save();

  res.json(payroll);
});

module.exports = router;
