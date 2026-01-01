const express = require("express");
const cors = require("cors");
const loanRoutes = require("./routes/loan.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Moved logging to BEFORE routes
app.use((req, res, next) => {
  console.log(req.method, req.url, req.body);
  next();
});

app.use("/api/loan", loanRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Loan AI Platform API running" });
});

module.exports = app;