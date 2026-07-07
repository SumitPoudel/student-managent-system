const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true
    },
    duration: {
        type: Number, // in years
        required: true
    },
    description: String,
    status: {
        type: String,
        enum: ['active', 'archived'],
        default: 'active'
    },
    totalStudents: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Course', CourseSchema);