const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');
const { AppError } = require('./utils/errorHandler');

const applyCourse = async (req, res, next) => {
    try {
        const { courseId } = req.body;
        if (!courseId) {
            return next(new AppError('Please provide course ID', 400));
        }
        const course = await Course.findById(courseId);
        if (!course) {
            return next(new AppError('Course not found', 404));
        }
        if (course.status !== 'active') {
            return next(new AppError('This course is not available for enrollment', 400));
        }
        const existing = await Enrollment.findOne({
            student: req.user._id,
            course: courseId
        });
        if (existing) {
            return next(new AppError('You have already applied for this course', 400));
        }
        const enrollment = await Enrollment.create({
            student: req.user._id,
            course: courseId
        });
        const populated = await Enrollment.findById(enrollment._id)
            .populate('course', 'name code duration description');
        res.status(201).json({
            status: 'success',
            data: { enrollment: populated }
        });
    } catch (error) {
        next(error);
    }
};

const getMyEnrollments = async (req, res, next) => {
    try {
        const enrollments = await Enrollment.find({ student: req.user._id })
            .populate('course', 'name code duration description')
            .sort({ createdAt: -1 });
        res.status(200).json({
            status: 'success',
            data: { enrollments }
        });
    } catch (error) {
        next(error);
    }
};

const getAvailableCourses = async (req, res, next) => {
    try {
        const enrolledCourseIds = await Enrollment.find({
            student: req.user._id,
            status: { $in: ['pending', 'approved'] }
        }).distinct('course');
        const courses = await Course.find({
            _id: { $nin: enrolledCourseIds },
            status: 'active'
        }).sort({ name: 1 });
        res.status(200).json({
            status: 'success',
            data: { courses }
        });
    } catch (error) {
        next(error);
    }
};

const cancelEnrollment = async (req, res, next) => {
    try {
        const enrollment = await Enrollment.findOne({
            _id: req.params.id,
            student: req.user._id
        });
        if (!enrollment) {
            return next(new AppError('Enrollment not found', 404));
        }
        if (enrollment.status === 'approved') {
            return next(new AppError('Cannot cancel an approved enrollment. Contact admin.', 400));
        }
        await Enrollment.findByIdAndDelete(req.params.id);
        res.status(200).json({
            status: 'success',
            message: 'Enrollment cancelled'
        });
    } catch (error) {
        next(error);
    }
};

const getAllEnrollments = async (req, res, next) => {
    try {
        const { status } = req.query;
        const filter = {};
        if (status) filter.status = status;
        const enrollments = await Enrollment.find(filter)
            .populate('student', 'name email')
            .populate('course', 'name code duration')
            .sort({ createdAt: -1 });
        res.status(200).json({
            status: 'success',
            data: { enrollments }
        });
    } catch (error) {
        next(error);
    }
};

const reviewEnrollment = async (req, res, next) => {
    try {
        const { status } = req.body;
        if (!status || !['approved', 'rejected'].includes(status)) {
            return next(new AppError('Please provide a valid status (approved or rejected)', 400));
        }
        const enrollment = await Enrollment.findById(req.params.id)
            .populate('course', 'name code');
        if (!enrollment) {
            return next(new AppError('Enrollment not found', 404));
        }
        if (enrollment.status !== 'pending') {
            return next(new AppError('This enrollment has already been reviewed', 400));
        }
        enrollment.status = status;
        enrollment.approvedBy = req.user._id;
        if (status === 'approved') {
            enrollment.approvedAt = new Date();
            await User.findByIdAndUpdate(enrollment.student, {
                'studentDetails.course': enrollment.course._id
            });
        } else {
            enrollment.rejectedAt = new Date();
        }
        await enrollment.save();
        const populated = await Enrollment.findById(enrollment._id)
            .populate('student', 'name email')
            .populate('course', 'name code duration');
        res.status(200).json({
            status: 'success',
            data: { enrollment: populated }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    applyCourse,
    getMyEnrollments,
    getAvailableCourses,
    cancelEnrollment,
    getAllEnrollments,
    reviewEnrollment
};
