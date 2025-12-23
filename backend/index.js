const express = require("express");
const app = express();

const cars = [
  { id: 1, name: "BMW X5", price: "₹75 Lakhs" },
  { id: 2, name: "Audi A6", price: "₹65 Lakhs" },
  { id: 3, name: "Mercedes C-Class", price: "₹60 Lakhs" }
];

app.get("/api/cars", (req, res) => {
  res.json(cars);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
