// Backend/models/Comment.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    gameId: {
        type: Number,
        required: true
    },
    userName: {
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
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Comment', commentSchema);