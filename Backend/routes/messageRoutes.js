
const express = require("express");
const router = express.Router();

const Message = require("../models/Message");

// GET ALL CONVERSATIONS
router.get("/", async (req, res) => {
    try {
        const conversations = await Message.find().sort({ updatedAt: -1 });

        res.status(200).json(conversations);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching messages"
        });
    }
});

// CREATE A NEW CONVERSATION
router.post("/", async (req, res) => {
    try {
        const { customerName, producerName, subject, text } = req.body;

        const conversation = await Message.create({
            customerName,
            producerName,
            subject,
            messages: [
                {
                    sender: "Customer",
                    text
                }
            ]
        });

        res.status(201).json({
            message: "Conversation created successfully",
            conversation
        });

    } catch (error) {
        console.error(error);

        res.status(400).json({
            message: "Error creating conversation"
        });
    }
});

// REPLY TO A CONVERSATION
router.post("/:id/reply", async (req, res) => {
    try {
        const { sender, text } = req.body;

        if (!["Customer", "Producer"].includes(sender) || !text?.trim()) {
            return res.status(400).json({
                message: "Valid sender and message text are required"
            });
        }

        const conversation = await Message.findByIdAndUpdate(
            req.params.id,
            {
                $push: {
                    messages: {
                        sender,
                        text: text.trim()
                    }
                }
            },
            { new: true, runValidators: true }
        );

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        res.status(200).json({
            message: "Reply sent successfully",
            conversation
        });

    } catch (error) {
        console.error(error);

        res.status(400).json({
            message: "Error sending reply"
        });
    }
});

// UPDATE CONVERSATION STATUS
router.put("/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Open", "Closed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid conversation status"
            });
        }

        const conversation = await Message.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        res.status(200).json({
            message: "Conversation status updated",
            conversation
        });

    } catch (error) {
        console.error(error);

        res.status(400).json({
            message: "Error updating conversation"
        });
    }
});

module.exports = router;

