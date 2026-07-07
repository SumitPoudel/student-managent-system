const mongoose = require('mongoose');

const StudyMaterialSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true
    },
    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    files: [{
        fileName: String,
        fileUrl: String,
        fileType: String
    }],
    type: {
        type: String,
        enum: ['notes', 'slides', 'reference', 'video', 'other'],
        default: 'notes'
    },
    status: {
        type: String,
        enum: ['active', 'archived'],
        default: 'active'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('StudyMaterial', StudyMaterialSchema);