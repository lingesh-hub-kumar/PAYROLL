const express = require("express");
const router = express.Router();
const Payslip = require("../models/Payslip");

/* Generate Payslip */
router.post("/generate", async (req, res) => {
  try {
    const payslip = new Payslip(req.body);
    await payslip.save();
    res.json({ message: "Payslip Generated", payslip });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Get Payslip */
router.get("/:employeeId", async (req, res) => {
  const payslip = await Payslip.findOne({
    employeeId: req.params.employeeId
  });
  res.json(payslip);
});

module.exports = router;
