const Assignment = require('../models/Assignment');
const Subject = require('../models/Subject');
const { AppError } = require('./utils/errorHandler');

const getMySubjects = async (req, res, next) => {
    try {
        const subjects = await Subject.find({ teachers: req.user._id, status: 'active' })
            .populate('course', 'name code')
            .sort({ name: 1 });
        res.status(200).json({ status: 'success', data: { subjects } });
    } catch (error) {
        next(error);
    }
};

const createAssignment = async (req, res, next) => {
    try {
        const { title, description, subjectId, maxMarks, deadline } = req.body;

        if (!title || !subjectId || !maxMarks || !deadline) {
            return next(new AppError('Please provide title, subject, maxMarks, and deadline', 400));
        }

        const subject = await Subject.findOne({ _id: subjectId, teachers: req.user._id });
        if (!subject) {
            return next(new AppError('Subject not found or you are not assigned to it', 404));
        }

        const attachments = [];
        if (req.file) {
            attachments.push({
                fileName: req.file.originalname,
                fileUrl: `/uploads/assignments/${req.file.filename}`,
                fileType: req.file.mimetype
            });
        }

        const assignment = await Assignment.create({
            title,
            description,
            subject: subjectId,
            createdBy: req.user._id,
            attachments,
            maxMarks: Number(maxMarks),
            deadline: new Date(deadline),
            status: 'open'
        });

        const populated = await Assignment.findById(assignment._id)
            .populate('subject', 'name code')
            .populate('createdBy', 'name email');

        res.status(201).json({ status: 'success', data: { assignment: populated } });
    } catch (error) {
        next(error);
    }
};

const getMyAssignments = async (req, res, next) => {
    try {
        const assignments = await Assignment.find({ createdBy: req.user._id })
            .populate('subject', 'name code')
            .sort({ createdAt: -1 });
        res.status(200).json({ status: 'success', data: { assignments } });
    } catch (error) {
        next(error);
    }
};

const getAssignment = async (req, res, next) => {
    try {
        const assignment = await Assignment.findById(req.params.id)
            .populate('subject', 'name code')
            .populate('createdBy', 'name email');
        if (!assignment) {
            return next(new AppError('Assignment not found', 404));
        }
        res.status(200).json({ status: 'success', data: { assignment } });
    } catch (error) {
        next(error);
    }
};

const deleteAssignment = async (req, res, next) => {
    try {
        const assignment = await Assignment.findOne({ _id: req.params.id, createdBy: req.user._id });
        if (!assignment) {
            return next(new AppError('Assignment not found or unauthorized', 404));
        }
        await Assignment.findByIdAndDelete(req.params.id);
        res.status(200).json({ status: 'success', message: 'Assignment deleted' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMySubjects,
    createAssignment,
    getMyAssignments,
    getAssignment,
    deleteAssignment
};
