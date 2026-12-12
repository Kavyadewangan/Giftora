
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true
    },

    producerName: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        default: "General Inquiry"
    },

    messages: [
        {
            sender: {
                type: String,
                enum: ["Customer", "Producer"],
                required: true
            },

            text: {
                type: String,
                required: true
            },

            sentAt: {
                type: Date,
                default: Date.now
            }
        }
    ],

    status: {
        type: String,
        enum: ["Open", "Closed"],
        default: "Open"
    }

}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);
