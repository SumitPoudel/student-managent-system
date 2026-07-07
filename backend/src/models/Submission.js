const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
    assignment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assignment',
        required: true
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    files: [{
        fileName: String,
        fileUrl: String,
        fileType: String
    }],
    submittedAt: {
        type: Date,
        default: Date.now
    },
    grade: {
        score: Number,
        feedback: String,
        gradedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        gradedAt: Date
    },
    status: {
        type: String,
        enum: ['pending', 'submitted', 'graded', 'resubmitted'],
        default: 'pending'
    }
}, {
    timestamps: true
});

// Ensure one submission per student per assignment
SubmissionSchema.index({ assignment: 1, student: 1 }, { unique: true });

module.exports = mongoose.model('Submission', SubmissionSchema);