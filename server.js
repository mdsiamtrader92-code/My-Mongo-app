const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/authDB")
  .then(() => console.log("MongoDB connected!"))
  .catch((err) => console.log("Error:", err));

app.use("/api", authRoutes);

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
