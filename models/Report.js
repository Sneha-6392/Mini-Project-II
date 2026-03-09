const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
    patientId: {
        type: String,
        ref: 'User',
        required: true
    },
    doctorId: {
        type: String,
        ref: 'User'
    },
    title: {
        type: String,
        required: [true, 'Report title is required'],
        trim: true
    },
    type: {
        type: String,
        enum: ['Lab Report', 'Prescription', 'X-Ray', 'MRI', 'CT Scan', 'Pathology', 'Other'],
        default: 'Other'
    },
    fileUrl: {
        type: String,
        required: [true, 'File URL is required']
    },
    reportDate: {
        type: Date,
        default: Date.now
    },
    summary: {
        type: String,
        trim: true
    },
    aiAnalysis: {
        type: String,
        trim: true
    },
    tags: [{ type: String, trim: true }],
    metrics: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ReportMetric' }]
}, { timestamps: true });

// Index for quick lookup by patient
ReportSchema.index({ patientId: 1, reportDate: -1 });

module.exports = mongoose.model('Report', ReportSchema);
