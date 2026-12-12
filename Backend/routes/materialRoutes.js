
const express = require("express");
const router = express.Router();

const Material = require("../models/Material");

// ADD MATERIAL
router.post("/", async (req, res) => {
    try {
        const {
            name,
            category,
            quantity,
            unit,
            lowStockThreshold
        } = req.body;

        const newMaterial = new Material({
            name,
            category,
            quantity,
            unit,
            lowStockThreshold
        });

        await newMaterial.save();

        res.status(201).json({
            message: "Material added successfully!",
            material: newMaterial
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding material",
            error: error.message
        });
    }
});

// GET ALL MATERIALS
router.get("/", async (req, res) => {
    try {
        const materials = await Material.find().sort({
            createdAt: -1
        });

        res.status(200).json(materials);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching materials",
            error: error.message
        });
    }
});

// UPDATE MATERIAL STOCK
router.put("/:id", async (req, res) => {
    try {
        const { quantity } = req.body;

        if (typeof quantity !== "number" || !Number.isFinite(quantity) || quantity < 0) {
            return res.status(400).json({
                message: "Please provide a valid quantity."
            });
        }

        const updatedMaterial = await Material.findByIdAndUpdate(
            req.params.id,
            { quantity },
            { new: true, runValidators: true }
        );

        if (!updatedMaterial) {
            return res.status(404).json({
                message: "Material not found."
            });
        }

        res.status(200).json({
            message: "Stock updated successfully!",
            material: updatedMaterial
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating stock",
            error: error.message
        });
    }
});

 // DELETE MATERIAL
router.delete("/:id", async (req, res) => {
    try {
        const deletedMaterial = await Material.findByIdAndDelete(
            req.params.id
        );

        if (!deletedMaterial) {
            return res.status(404).json({
                message: "Material not found."
            });
        }

        res.status(200).json({
            message: "Material deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting material",
            error: error.message
        });
    }
});

module.exports = router;
