
const mongoose = require("mongoose");

const designSchema = new mongoose.Schema({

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
        default: ""
    },

    image: {
        type: String,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Design", designSchema);
