require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const reviewRoutes = require("./routes/reviews");
const authRoutes = require("./routes/auth");

const uploadsRoutes = require("./routes/uploads");

app.use("/api/reviews", reviewRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/uploads", uploadsRoutes);

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});