
const express = require("express");
const router = express.Router();

const ServiceArea = require("../models/ServiceArea");

// ADD SERVICE AREA
router.post("/", async (req, res) => {
    try {
        const {
            city,
            state,
            pincode,
            deliveryCharge,
            estimatedDays
        } = req.body;

        const area = await ServiceArea.create({
            city,
            state,
            pincode,
            deliveryCharge,
            estimatedDays
        });

        res.status(201).json({
            message: "Service area added successfully",
            area
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error adding service area"
        });
    }
});

// GET ALL SERVICE AREAS
router.get("/", async (req, res) => {
    try {
        const areas = await ServiceArea.find().sort({ createdAt: -1 });

        res.status(200).json(areas);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching service areas"
        });
    }
});

// DELETE SERVICE AREA
router.delete("/:id", async (req, res) => {
    try {
        const area = await ServiceArea.findByIdAndDelete(req.params.id);

        if (!area) {
            return res.status(404).json({
                message: "Service area not found"
            });
        }

        res.status(200).json({
            message: "Service area deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error deleting service area"
        });
    }
});

module.exports = router;
