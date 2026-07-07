const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false
    },
    role: {
        type: String,
        enum: ['admin', 'teacher', 'student'],
        required: true
    },
    profile: {
        bio: String,
        contact: String,
        profilePicture: String
    },
    // For Students only
    studentDetails: {
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course'
        },
        batch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Batch'
        },
        enrollmentYear: Number,
        rollNumber: String
    },
    // For Teachers only
    teacherDetails: {
        qualification: String,
        specialization: String,
        assignedSubjects: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Subject'
        }]
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'suspended'],
        default: 'active'
    },
    lastLogin: Date,
    passwordResetToken: String,
    passwordResetExpires: Date
}, {
    timestamps: true // Adds createdAt and updatedAt
});

// Don't return password in queries
UserSchema.methods.toJSON = function() {
    const user = this.toObject();
    delete user.password;
    delete user.passwordResetToken;
    delete user.passwordResetExpires;
    return user;
};

module.exports = mongoose.model('User', UserSchema);