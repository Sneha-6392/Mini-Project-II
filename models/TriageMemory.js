const mongoose = require('mongoose');

const triageMemorySchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true
    },
    lastAssessmentDate: {
        type: Date,
        default: Date.now
    },
    // AI-generated summary of their recent health history
    healthSummary: {
        type: String,
        default: "No previous medical history recorded in triage."
    },
    // Track persistent red/orange flags
    criticalHistory: [{
        date: Date,
        flag: String, // e.g., "Chest Pain", "High Fever"
        severity: String
    }],
    totalAssessments: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('TriageMemory', triageMemorySchema);
