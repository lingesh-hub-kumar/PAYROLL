const express = require("express");
const cors = require("cors");
const payslipRoutes = require("./routes/payslipRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/payslip", payslipRoutes);

// TEST ROUTE (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("Payroll Backend Running 🚀");
});

// ROUTES
app.use("/api/salary-structure", require("./routes/salaryStructureRoutes"));
app.use("/api/payroll", require("./routes/payrollRoutes"));
app.use("/api/payslip", require("./routes/payslipRoutes"));

module.exports = app;