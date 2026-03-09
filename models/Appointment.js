const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    patientId: {
        type: String,
        ref: 'User',
        required: [true, 'Patient ID is required']
    },
    doctorId: {
        type: String,
        ref: 'User',
        required: [true, 'Doctor ID is required']
    },
    date: {
        type: Date,
        required: [true, 'Appointment date is required']
    },
    timeSlot: {
        type: String,
        required: [true, 'Time slot is required'],
        trim: true
    },
    status: {
        type: String,
        enum: {
            values: ['pending', 'confirmed', 'completed', 'cancelled'],
            message: '{VALUE} is not a valid status'
        },
        default: 'pending'
    },
    meetingLink: { type: String, trim: true },
    symptoms: { type: String, maxlength: 2000, trim: true },
    notes: { type: String, maxlength: 2000, trim: true },
    sharedReports: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Report' }],
}, { timestamps: true });

AppointmentSchema.index({ doctorId: 1, status: 1, date: -1 });
AppointmentSchema.index({ patientId: 1, date: -1 });

module.exports = mongoose.model('Appointment', AppointmentSchema);
