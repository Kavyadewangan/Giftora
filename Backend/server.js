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
const materialRoutes = require("./routes/materialRoutes");
app.use("/api/materials", materialRoutes);
const designRoutes = require("./routes/designRoutes");
app.use("/api/designs", designRoutes);
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);
const serviceAreaRoutes = require("./routes/serviceAreaRoutes");
app.use("/api/service-areas", serviceAreaRoutes);
const quotationRoutes = require("./routes/quotationRoutes");
app.use("/api/quotations", quotationRoutes);
const messageRoutes = require("./routes/messageRoutes");
app.use("/api/messages", messageRoutes);
const workshopVisitRoutes = require("./routes/workshopVisitRoutes");
app.use("/api/workshop-visits", workshopVisitRoutes);
const reviewRoutes = require("./routes/reviewRoutes");
app.use("/api/reviews", reviewRoutes);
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

