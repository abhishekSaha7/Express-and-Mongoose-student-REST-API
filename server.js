require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const studentRouter = require("./routes/studentRoutes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", message: "Student API running" });
});

app.use("/api/v1/students", studentRouter);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
};

startServer();
