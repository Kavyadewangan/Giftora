
const mongoose = require("mongoose");

const businessProfileSchema = new mongoose.Schema({
    businessName: {
        type: String,
        required: true
    },
    ownerName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ""
    },
    address: {
        type: String,
        required: true
    },
    logo: {
        type: String,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("BusinessProfile", businessProfileSchema);
