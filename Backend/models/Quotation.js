
const mongoose = require("mongoose");

const quotationSchema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true
    },

    productName: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    customizationDetails: {
        type: String,
        default: ""
    },

    customerBudget: {
        type: Number,
        default: 0
    },

    quotedPrice: {
        type: Number,
        default: 0
    },

    manufacturingDays: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        enum: ["Pending", "Quoted", "Accepted", "Rejected"],
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Quotation", quotationSchema);
