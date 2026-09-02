const express = require("express");
const cors = require("cors");
const pinoHttp = require("pino-http");

const logger = require("./utils/logger");
const authRoutes = require("./routes/auth.routes");
const notesRoutes = require("./routes/notes.routes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(pinoHttp({ logger }));
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/users", userRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Notes App API is running",
  });
});

module.exports = app;


//ye backend ki main file hai jo backend ko setup karti hai aur different routes ko connect karti hai.
//cros use kia gya hai frontend ko backend se connect krne k lye
//JSON data read krne k lye
//login/signup, notes aur users wali files ko backend ke saath connect kiya gaya hai.