const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const salaryRoutes = require("./routes/salaryRoutes");
const attendanceRoutes = require("./routes/AttendanceRoutes");
const payrollRoutes = require("./routes/payrollRoutes");
const payslipRoutes = require("./routes/payslipRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/payrollDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/salary", salaryRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/payroll", payrollRoutes);
app.use("/payslip", payslipRoutes);

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
