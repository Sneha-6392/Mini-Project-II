const mongoose = require('mongoose');

const vitalSchema = new mongoose.Schema({
    user: {
        type: String,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['weight', 'heart_rate', 'blood_pressure'],
        required: true
    },
    value: {
        type: String,
        required: true
    },
    recordedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

vitalSchema.index({ user: 1, recordedAt: -1 });

module.exports = mongoose.model('Vital', vitalSchema);
