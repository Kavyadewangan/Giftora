const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Existing authentication routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Business profile routes
const businessRoutes = require("./routes/businessRoutes");
app.use("/api/business", businessRoutes);

// Product management routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Database connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch(err => {
        console.log("MongoDB connection error:", err);
    });