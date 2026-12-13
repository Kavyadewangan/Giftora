
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const Product = require("../models/Product");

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
        files: 10,
        fileSize: 5 * 1024 * 1024
    }
});

// ADD PRODUCT
router.post("/", upload.array("images", 10), async (req, res) => {
    try {
const {
    name,
    category,
    description,
    customization,
    price,
    customizationCharge,
    materialCharge,
    producerId
} = req.body;
        const imagePaths = req.files.map(file => {
            return `/uploads/${file.filename}`;
        });

       const product = await Product.create({
    producerId,
    name,
    category,
    description,
    customization,
    price,
    customizationCharge: Number(customizationCharge) || 0,
    materialCharge: Number(materialCharge) || 0,
    images: imagePaths
});

        res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error adding product"
        });
    }
});
// GET PRODUCTS BY PRODUCER
router.get("/producer/:producerId", async (req, res) => {
    try {
        const products = await Product.find({
            producerId: req.params.producerId
        }).sort({ createdAt: -1 });

        res.status(200).json(products);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error fetching producer products"
        });
    }
});
// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching products"
        });
    }
});

module.exports = router;
