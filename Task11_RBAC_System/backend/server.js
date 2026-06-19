require("dotenv").config();
const express = require("express");
const cors = require("cors");



const app = express();

require("./config/db");

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const userRoutes =
require("./routes/userRoutes");
const dashboardRoutes =
require("./routes/dashboardRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.send("RBAC Authentication API Running");
});

app.listen(process.env.PORT, () => {
  console.log("Server running");
});