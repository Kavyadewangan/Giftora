
const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

// LOGIN API
router.post("/login", async (req, res) => {
    try {
        const { email, password, role } = req.body;

        // Check required fields
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        // Find user
        const user = await User.findOne({
            email: email.toLowerCase(),
            role: role
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email, password or role"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email, password or role"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Send response
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
});

module.exports = router;
