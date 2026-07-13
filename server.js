const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/check-eligibility", (req, res) => {
  // Convert to numbers (VERY IMPORTANT)
  const age = Number(req.body.age);
  const income = Number(req.body.income);
  const gender = req.body.gender;
  const category = req.body.category;

  let schemes = [];

  // Income based
  if (income < 200000) {
    schemes.push("Low Income Support Scheme");
  }

  // Age based
  if (age >= 60) {
    schemes.push("Senior Citizen Pension Scheme");
  }

  // Category based
  if (category === "sc" || category === "st") {
    schemes.push("Reserved Category Scholarship");
  }

  // Gender based
  if (gender === "female") {
    schemes.push("Women Welfare Scheme");
  }

  res.json({ eligibleSchemes: schemes });
});

app.listen(5000, () => {
  console.log("Server started on port 5000 🚀");
});
