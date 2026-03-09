const mongoose = require('mongoose');

const reportMetricSchema = new mongoose.Schema({
    report: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Report',
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    value: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        default: ''
    },
    normal_min: {
        type: Number
    },
    normal_max: {
        type: Number
    },
    status: {
        type: String,
        enum: ['Low', 'Normal', 'High', 'Unknown'],
        default: 'Unknown'
    },
    category: {
        type: String, // e.g., 'Hematology', 'Lipid Profile'
        default: 'General'
    }
}, { timestamps: true });

reportMetricSchema.index({ report: 1, name: 1 });

module.exports = mongoose.models.ReportMetric || mongoose.model('ReportMetric', reportMetricSchema);
