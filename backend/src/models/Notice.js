const mongoose = require('mongoose');

const NoticeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    attachments: [{
        fileName: String,
        fileUrl: String
    }],
    priority: {
        type: String,
        enum: ['normal', 'urgent', 'critical'],
        default: 'normal'
    },
    targetAudience: {
        type: String,
        enum: ['all', 'students', 'teachers', 'course', 'batch'],
        required: true
    },
    targetIds: [{
        type: mongoose.Schema.Types.ObjectId,
        refPath: 'targetModel'
    }],
    targetModel: {
        type: String,
        enum: ['Course', 'Batch']
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    publishDate: {
        type: Date,
        default: Date.now
    },
    expiryDate: Date,
    status: {
        type: String,
        enum: ['draft', 'published', 'expired'],
        default: 'published'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Notice', NoticeSchema);