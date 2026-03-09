const mongoose = require('mongoose');

const PharmacySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Pharmacy name is required'],
        trim: true
    },
    ownerName: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required']
    },
    license: {
        type: String,
        required: [true, 'Pharmacy license is required'],
        unique: true
    },
    address: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true },
        landmark: String
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    },
    operatingHours: {
        open: { type: String, default: '09:00' },
        close: { type: String, default: '21:00' }
    },
    isOpen24x7: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    totalRatings: {
        type: Number,
        default: 0
    },
    image: {
        type: String,
        default: '/images/pharmacy-default.png'
    },
    verified: {
        type: Boolean,
        default: false
    },
    userId: {
        type: String,
        ref: 'User' // Link to pharmacy user account
    },
    status: {
        type: String,
        enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
        default: 'ACTIVE'
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Create geospatial index for location-based queries
PharmacySchema.index({ location: '2dsphere' });

// Virtual for full address
PharmacySchema.virtual('fullAddress').get(function () {
    return `${this.address.street}, ${this.address.city}, ${this.address.state} - ${this.address.pincode}`;
});

module.exports = mongoose.model('Pharmacy', PharmacySchema);
