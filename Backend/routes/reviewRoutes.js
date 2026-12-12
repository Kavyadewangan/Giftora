
const express = require("express");
const router = express.Router();

const Review = require("../models/Review");

// Get all reviews
router.get("/", async (req, res) => {
    try {
        const reviews = await Review.find().sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a review
router.post("/", async (req, res) => {
    try {
        const review = new Review(req.body);
        const savedReview = await review.save();

        res.status(201).json(savedReview);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Add or update producer reply
router.put("/:id/reply", async (req, res) => {
    try {
        const { producerReply } = req.body;

        const review = await Review.findByIdAndUpdate(
            req.params.id,
            { producerReply },
            { new: true, runValidators: true }
        );

        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        res.json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
