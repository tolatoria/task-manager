const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    label: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    startDate: {
        type: Date
    },
    deadline: {
        type: Date
    }
}, {timestamps: true});

const task = mongoose.model("task", taskSchema);

module.exports = task;