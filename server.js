const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const testRoute = require("./routes/testRoute");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Connect to DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/test", testRoute);
app.use("/api/auth", authRoutes);

// Server
app.listen(5002, () => {
    console.log("Server running on port 5002");
});
