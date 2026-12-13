
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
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

    customization: {
    type: String,
    default: ""
},

customizationDetails: {
    color: { type: String, default: "" },
    size: { type: String, default: "" },
    material: { type: String, default: "" },
    design: { type: String, default: "" },
    customText: { type: String, default: "" },
    position: { type: String, default: "" },
    uploadedImage: { type: String, default: "" }
},

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    status: {
        type: String,
        enum: [
            "Pending",
            "Accepted",
            "Rejected",
            "In Production",
            "Ready for Dispatch",
            "Shipped",
            "Delivered"
        ],
        default: "Pending"
    },

    productionNotes: {
        type: String,
        default: ""
    }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
