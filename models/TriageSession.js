const mongoose = require('mongoose');

const triageSessionSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    symptoms: {
        type: String,
        required: true
    },
    duration: String,
    severity: Number,
    additionalInfo: String,

    // AI Assessment
    triageLevel: {
        type: String,
        enum: ['Emergency', 'Urgent', 'Non-Urgent', 'Self-Care'],
        required: true
    },
    colorCode: String,
    summary: String,
    recommendation: String,
    reasoning: String,
    source: String,

    // Compliance
    userConsent: {
        type: Boolean,
        required: true,
        default: false
    },
    consentTimestamp: {
        type: Date
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('TriageSession', triageSessionSchema);
