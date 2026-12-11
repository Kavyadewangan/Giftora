
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const BusinessProfile = require("../models/BusinessProfile");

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

// Allow image files only
const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    }
});

// SAVE OR UPDATE BUSINESS PROFILE
router.post("/", upload.single("logo"), async (req, res) => {
    try {
        const { businessName, ownerName, email, phone, description, address } = req.body;

        let profile = await BusinessProfile.findOne();

        const logo = req.file
            ? `/uploads/${req.file.filename}`
            : profile?.logo || "";

        if (profile) {
            profile.businessName = businessName;
            profile.ownerName = ownerName;
            profile.email = email;
            profile.phone = phone;
            profile.description = description;
            profile.address = address;
            profile.logo = logo;

            await profile.save();
        } else {
            profile = await BusinessProfile.create({
                businessName,
                ownerName,
                email,
                phone,
                description,
                address,
                logo
            });
        }

        res.status(200).json({
            message: "Business profile saved successfully",
            profile
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error saving business profile"
        });
    }
});

// GET BUSINESS PROFILE
router.get("/", async (req, res) => {
    try {
        const profile = await BusinessProfile.findOne();

        if (!profile) {
            return res.status(404).json({
                message: "Business profile not found"
            });
        }

        res.status(200).json(profile);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching business profile"
        });
    }
});

module.exports = router;
