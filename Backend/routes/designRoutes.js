
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const Design = require("../models/Design");

// Configure image storage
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

// Allow only image files
const upload = multer({
    storage: storage,

    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    },

    limits: {
        files: 1,
        fileSize: 5 * 1024 * 1024
    }
});

// ADD DESIGN
router.post("/", upload.single("image"), async (req, res) => {
    try {
        const { name, category, description } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a design image"
            });
        }

        const design = await Design.create({
            name,
            category,
            description,
            image: `/uploads/${req.file.filename}`
        });

        res.status(201).json({
            message: "Design added successfully",
            design
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error adding design"
        });
    }
});

// GET ALL DESIGNS
router.get("/", async (req, res) => {
    try {
        const designs = await Design.find().sort({ createdAt: -1 });

        res.status(200).json(designs);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching designs"
        });
    }
});

// DELETE DESIGN
router.delete("/:id", async (req, res) => {
    try {
        const design = await Design.findByIdAndDelete(req.params.id);

        if (!design) {
            return res.status(404).json({
                message: "Design not found"
            });
        }

        res.status(200).json({
            message: "Design deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error deleting design"
        });
    }
});

module.exports = router;

