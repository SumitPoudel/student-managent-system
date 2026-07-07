const Assignment = require('../models/Assignment');
const Subject = require('../models/Subject');
const { AppError } = require('./utils/errorHandler');
const path = require('path');
const fs = require('fs');

const getAssignments = async (req, res, next) => {
    try {
        const studentCourse = req.user.studentDetails?.course;
        if (!studentCourse) {
            return next(new AppError('You are not enrolled in any course', 400));
        }

        const subjects = await Subject.find({ course: studentCourse, status: 'active' });
        const subjectIds = subjects.map(s => s._id);

        const assignments = await Assignment.find({
            subject: { $in: subjectIds },
            status: 'open'
        })
            .populate('subject', 'name code')
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({ status: 'success', data: { assignments } });
    } catch (error) {
        next(error);
    }
};

const downloadAssignment = async (req, res, next) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) {
            return next(new AppError('Assignment not found', 404));
        }

        const fileIndex = parseInt(req.params.fileIndex) || 0;
        const file = assignment.attachments[fileIndex];
        if (!file) {
            return next(new AppError('File not found', 404));
        }

        const filePath = path.join(__dirname, '../../', file.fileUrl);
        if (!fs.existsSync(filePath)) {
            return next(new AppError('File not found on server', 404));
        }

        const fileName = file.fileName || path.basename(file.fileUrl);
        res.download(filePath, fileName);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAssignments,
    downloadAssignment
};
