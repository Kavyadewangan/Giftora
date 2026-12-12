
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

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
router.post("/", async (req, res) => {
    try {
        const order = new Order(req.body);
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
