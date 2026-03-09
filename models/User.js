const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const ReviewSchema = new mongoose.Schema({
    patientId: { type: String, ref: 'User' },
    rating: Number,
    comment: String,
    date: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
    _id: { type: String }, // Custom ID: PATxxxxxx, DOCxxxxxx, ADMxxxxxx
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters'],
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
    },
    password: {
        type: String,
        minlength: [6, 'Password must be at least 6 characters']
    },
    role: { type: String, enum: ['patient', 'doctor', 'admin', 'pharmacy'], default: 'patient' },
    mobileNumber: {
        type: String,
        trim: true,
        match: [/^[+]?[\d\s-]{7,20}$/, 'Please enter a valid phone number']
    },
    profilePic: { type: String, default: '/images/default-profile.png' },
    googleId: { type: String },

    // Doctor Specific
    speciality: { type: String, trim: true, maxlength: 100 },
    qualification: { type: String, trim: true, maxlength: 200 },
    medicalLicense: { type: String }, // URL to uploaded file
    licenseNumber: { type: String, trim: true },
    experience: { type: Number, min: 0, max: 70 }, // Years

    charges: { type: Number, min: 0 },
    clinicLocation: {
        lat: { type: Number, min: -90, max: 90 },
        lng: { type: Number, min: -180, max: 180 }
    },
    availability: [{
        day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
        slots: [{ type: String }]
    }],
    bio: { type: String, maxlength: 1000 },
    verificationStatus: { type: String, enum: ['unverified', 'pending', 'verified', 'suspended'], default: 'unverified' },
    isBlocked: { type: Boolean, default: false },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: [ReviewSchema],

    // Pharmacy Specific
    shopName: { type: String, trim: true, maxlength: 200 },
    yearsInBusiness: { type: Number, min: 0, max: 100 },
    gstNumber: { type: String, trim: true },
    licenseType: { type: String, trim: true },
    pharmacyLicense: { type: String },
    pharmacyDocuments: [{ type: String }], // Array of license document URLs
    pharmacyCertificates: [{ type: String }], // Array of certificate URLs

    // Patient Specific
    dob: { type: Date },
    gender: { type: String, enum: ['Male', 'Female', 'Other', ''] },
    bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', ''] },
    address: { type: String, maxlength: 500 },
    emergencyContact: { type: String, maxlength: 100 },

}, { timestamps: true });

UserSchema.index({ role: 1, verificationStatus: 1 });

// Password Hash Middleware
UserSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (err) {
        throw err;
    }
});

// Match Password Method
UserSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
