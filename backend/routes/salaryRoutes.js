const express = require("express");
const Salary = require("../models/SalaryStructure");
const router = express.Router();

router.post("/add", async (req, res) => {
  await new Salary(req.body).save();
  res.send("Salary structure added");
});

module.exports = router;
