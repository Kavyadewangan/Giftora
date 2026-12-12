
const express = require("express");
const router = express.Router();

const Quotation = require("../models/Quotation");

// GET ALL QUOTATIONS
router.get("/", async (req, res) => {
    try {
        const quotations = await Quotation.find().sort({ createdAt: -1 });

        res.status(200).json(quotations);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching quotations"
        });
    }
});

// CREATE QUOTATION REQUEST
router.post("/", async (req, res) => {
    try {
        const quotation = await Quotation.create(req.body);

        res.status(201).json({
            message: "Quotation request created successfully",
            quotation
        });

    } catch (error) {
        console.error(error);

        res.status(400).json({
            message: "Error creating quotation request"
        });
    }
});

// UPDATE QUOTATION
router.put("/:id", async (req, res) => {
    try {
        const quotation = await Quotation.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!quotation) {
            return res.status(404).json({
                message: "Quotation not found"
            });
        }

        res.status(200).json({
            message: "Quotation updated successfully",
            quotation
        });

    } catch (error) {
        console.error(error);

        res.status(400).json({
            message: "Error updating quotation"
        });
    }
});

module.exports = router;
