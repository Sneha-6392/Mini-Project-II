const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
    pharmacy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pharmacy',
        required: true
    },
    name: {
        type: String,
        required: [true, 'Medicine name is required'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Tablet', 'Syrup', 'Injection', 'Capsule', 'Drops', 'Cream', 'Other'],
        trim: true
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price must be positive']
    },
    mrp: {
        type: Number, // Maximum Retail Price
        required: true
    },
    discount: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    stock: {
        type: Number,
        required: [true, 'Stock quantity is required'],
        min: [0, 'Stock cannot be negative'],
        default: 0
    },
    expiryDate: {
        type: Date,
        required: [true, 'Expiry date is required']
    },
    description: {
        type: String,
        trim: true
    },
    manufacturer: {
        type: String,
        trim: true
    },
    packSize: {
        type: String, // e.g., "10 tablets", "100ml"
        trim: true
    },
    requiresPrescription: {
        type: Boolean,
        default: false
    },
    image: {
        type: String, // URL to image
        default: '/images/medicines/default.png'
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for status
MedicineSchema.virtual('status').get(function () {
    if (this.stock <= 0) return 'Out of Stock';
    if (new Date(this.expiryDate) < new Date()) return 'Expired';
    return 'In Stock';
});

// Virtual for isAvailable (simplifies query logic mostly on client side filtering, though usually done via query)
MedicineSchema.virtual('isAvailable').get(function () {
    return this.stock > 0 && new Date(this.expiryDate) > new Date();
});

module.exports = mongoose.model('Medicine', MedicineSchema);
