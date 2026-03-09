const mongoose = require('mongoose');

const EmergencySchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            ref: 'User',
            required: [true, 'User ID is required']
        },
        location: {
            lat: {
                type: Number,
                required: [true, 'Latitude is required'],
                min: [-90, 'Latitude must be between -90 and 90'],
                max: [90, 'Latitude must be between -90 and 90']
            },
            lng: {
                type: Number,
                required: [true, 'Longitude is required'],
                min: [-180, 'Longitude must be between -180 and 180'],
                max: [180, 'Longitude must be between -180 and 180']
            }
        },
        status: {
            type: String,
            enum: {
                values: ['pending', 'accepted', 'confirmed', 'cancelled', 'unavailable', 'resolved'],
                message: '{VALUE} is not a valid status'
            },
            default: 'pending'
        },
        acceptedBy: { type: String, ref: 'User', default: null },
        acceptedAt: { type: Date, default: null },
        resolvedAt: { type: Date, default: null },
        notes: { type: String, maxlength: 1000, trim: true }
    },
    { timestamps: true }
);

EmergencySchema.index({ status: 1, createdAt: -1 });
EmergencySchema.index({ userId: 1, createdAt: -1 });
EmergencySchema.index({ acceptedBy: 1, acceptedAt: -1 });

module.exports = mongoose.model('Emergency', EmergencySchema);
