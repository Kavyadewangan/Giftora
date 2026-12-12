
const mongoose = require("mongoose");

const workshopVisitSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    visitDate: {
        type: String,
        required: true
    },
    visitTime: {
        type: String,
        required: true
    },
    purpose: {
        type: String,
        default: "General Visit"
    },
    status: {
        type: String,
        enum: ["Pending", "Accepted", "Rejected"],
        default: "Pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("WorkshopVisit", workshopVisitSchema);
