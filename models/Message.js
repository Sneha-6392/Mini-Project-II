const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    senderId: { type: String, ref: 'User', required: true },
    receiverId: { type: String, ref: 'User', required: true },
    content: { type: String, required: true },
    attachment: { type: mongoose.Schema.Types.ObjectId, ref: 'Report' },
    timestamp: { type: Date, default: Date.now },
    read: { type: Boolean, default: false }
}, { timestamps: true });

MessageSchema.index({ senderId: 1, receiverId: 1, timestamp: -1 });

module.exports = mongoose.model('Message', MessageSchema);
