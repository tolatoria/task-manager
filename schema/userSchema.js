const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    phoneNumber: {
        type: Number,
        required: true
    },

    otp: {type: String},
    otpInvalid: {type: Date},
    lateOtpSent: {type: Date},
    verification: {
        type: Boolean,
        default: false
    }
}, {timestamps: true})

const user = mongoose.model("user", userSchema);

module.exports = user;