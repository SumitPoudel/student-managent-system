const mongoose = require('mongoose');

const FeedbackFormSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    targetTeacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    targetSubject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject'
    },
    questions: [{
        questionText: String,
        questionType: {
            type: String,
            enum: ['rating', 'multipleChoice', 'text']
        },
        options: [String], // For multiple choice
        required: Boolean
    }],
    openDate: Date,
    closeDate: Date,
    status: {
        type: String,
        enum: ['draft', 'active', 'closed'],
        default: 'draft'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

// Feedback Response (Anonymous - no student link)
const FeedbackResponseSchema = new mongoose.Schema({
    form: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FeedbackForm',
        required: true
    },
    // NO student reference - completely anonymous
    responses: [{
        questionId: mongoose.Schema.Types.ObjectId,
        answer: mongoose.Schema.Types.Mixed
    }],
    submittedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = {
    FeedbackForm: mongoose.model('FeedbackForm', FeedbackFormSchema),
    FeedbackResponse: mongoose.model('FeedbackResponse', FeedbackResponseSchema)
};