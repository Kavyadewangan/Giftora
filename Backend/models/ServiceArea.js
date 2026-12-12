
const mongoose = require("mongoose");

const serviceAreaSchema = new mongoose.Schema({

    city: {
        type: String,
        required: true,
        trim: true
    },

    state: {
        type: String,
        required: true,
        trim: true
    },

    pincode: {
        type: String,
        required: true,
        match: /^[0-9]{6}$/
    },

    deliveryCharge: {
        type: Number,
        required: true,
        min: 0
    },

    estimatedDays: {
        type: Number,
        required: true,
        min: 1
    }

}, { timestamps: true });

module.exports = mongoose.model("ServiceArea", serviceAreaSchema);
