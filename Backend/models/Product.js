
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    producerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "BusinessProfile",
    default: null
},
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    customization: {
        type: String,
        default: ""
    },
    price: {
        type: Number,
        required: true
    },
    customizationCharge: {
        type: Number,
        default: 0
    },
    materialCharge: {
        type: Number,
        default: 0
    },
    images: {
        type: [String],
        default: []
    }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
