const mongoose = require('mongoose');

const ReminderSchema = new mongoose.Schema({
    userId: { type: String, ref: 'User', required: true },
    type: {
        type: String,
        enum: ['medicine', 'appointment', 'general', 'Medicine', 'Appointment', 'General'],
        required: true
    },
    title: { type: String },
    description: { type: String },
    time: { type: Date },
    datetime: { type: Date },
    isCompleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

ReminderSchema.pre('validate', function () {
    if (this.time && !this.datetime) this.datetime = this.time;
    if (this.datetime && !this.time) this.time = this.datetime;
});

ReminderSchema.index({ userId: 1, datetime: 1 });

module.exports = mongoose.model('Reminder', ReminderSchema);
