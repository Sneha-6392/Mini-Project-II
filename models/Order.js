const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
    medicine: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Medicine',
        required: true
    },
    name: String, // Snapshot of name at time of order
    price: Number, // Snapshot of price at time of order
    quantity: {
        type: Number,
        required: true,
        min: 1
    }
});

const OrderSchema = new mongoose.Schema({
    orderNumber: {
        type: String,
        unique: true,
        required: true
    },
    user: {
        type: String, // Using String ID based on User model
        ref: 'User',
        required: true
    },
    pharmacy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pharmacy',
        required: true
    },
    items: [OrderItemSchema],
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['NEW_ORDER', 'CONFIRMED', 'PACKING', 'READY_FOR_DELIVERY', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'],
        default: 'NEW_ORDER'
    },
    deliveryAddress: {
        addressLine: { type: String, required: true },
        city: { type: String, required: true },
        pincode: { type: String, required: true },
        phone: { type: String, required: true },
        gps: {
            lat: Number,
            lng: Number
        }
    },
    paymentMethod: {
        type: String,
        enum: ['COD', 'ONLINE'],
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['PENDING', 'COMPLETED', 'FAILED'],
        default: 'PENDING'
    },
    deliveryPerson: {
        type: String, // User ID (Delivery Role)
        ref: 'User'
    },
    prescriptionImage: {
        type: String // URL if prescription required
    },
    notes: {
        type: String
    },
    cancellationReason: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
