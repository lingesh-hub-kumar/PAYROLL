const mongoose = require("mongoose");

module.exports = mongoose.model("SalaryStructure",
  new mongoose.Schema({
    employeeId: String,
    basic: Number,
    hra: Number,
    allowance: Number,
    pf: Number,
    esi: Number,
    tax: Number
  })
);
