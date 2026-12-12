
const express = require("express");
const router = express.Router();

const WorkshopVisit = require("../models/Workshop");

// Get all workshop visit requests
router.get("/", async (req, res) => {
    try {
        const visits = await WorkshopVisit.find().sort({ createdAt: -1 });
        res.json(visits);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a workshop visit request
router.post("/", async (req, res) => {
    try {
        const visit = new WorkshopVisit(req.body);
        const savedVisit = await visit.save();

        res.status(201).json(savedVisit);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update visit status
router.put("/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Pending", "Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const visit = await WorkshopVisit.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!visit) {
            return res.status(404).json({ message: "Visit not found" });
        }

        res.json(visit);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
