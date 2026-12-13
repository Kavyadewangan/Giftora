
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname);

        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

// Get all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new order
router.post("/", upload.single("uploadedImage"), async (req, res) =>  {
    try {
        const {
            customerName,
            productName,
            quantity,
            totalAmount
        } = req.body;

        if (!customerName || !productName || !quantity || totalAmount === undefined) {
            return res.status(400).json({
                message: "Please provide all required order details"
            });
        }

       const orderData = { ...req.body };

if (typeof orderData.customizationDetails === "string") {
    try {
        orderData.customizationDetails = JSON.parse(
            orderData.customizationDetails
        );
    } catch (error) {
        return res.status(400).json({
            message: "Invalid customization details"
        });
    }
}

if (req.file) {
    orderData.customizationDetails = {
        ...orderData.customizationDetails,
        uploadedImage: `/uploads/${req.file.filename}`
    };
}

const order = new Order(orderData);
const savedOrder = await order.save();

        res.status(201).json(savedOrder);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update order status and production notes
router.put("/:id/status", async (req, res) => {
    try {
        const { status, productionNotes } = req.body;

        const allowedStatuses = [
            "Pending",
            "Accepted",
            "Rejected",
            "In Production",
            "Ready for Dispatch",
            "Shipped",
            "Delivered"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid order status" });
        }

        const updates = { status };

        if (productionNotes !== undefined) {
            updates.productionNotes = productionNotes;
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
