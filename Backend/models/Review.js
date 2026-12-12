
const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    productName: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        default: ""
    },
    producerReply: {
        type: String,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("Review", reviewSchema);
