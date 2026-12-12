
const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        default: ""
    },
    quantity: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        required: true
    },
    lowStockThreshold: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model("Material", materialSchema);
