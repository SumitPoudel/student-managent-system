// backend/src/middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { AppError } = require('../controllers/utils/errorHandler');

// Protect routes
const protect = async (req, res, next) => {
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return next(new AppError('You are not logged in. Please log in to access this resource.', 401));
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            return next(new AppError('Invalid token. Please log in again.', 401));
        }

        const user = await User.findById(decoded.id);
        if (!user) {
            return next(new AppError('The user belonging to this token no longer exists.', 401));
        }

        if (user.status !== 'active') {
            return next(new AppError('Your account is inactive. Please contact admin.', 403));
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
};

// Check if user is admin
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return next(new AppError('Access denied. Admin only.', 403));
    }
    next();
};

// Check if user is teacher
const isTeacher = (req, res, next) => {
    if (req.user.role !== 'teacher') {
        return next(new AppError('Access denied. Teacher only.', 403));
    }
    next();
};

// Check if user is student
const isStudent = (req, res, next) => {
    if (req.user.role !== 'student') {
        return next(new AppError('Access denied. Student only.', 403));
    }
    next();
};

// Check if user is teacher or admin
const isTeacherOrAdmin = (req, res, next) => {
    if (!['admin', 'teacher'].includes(req.user.role)) {
        return next(new AppError('Access denied. Teachers and Admins only.', 403));
    }
    next();
};

module.exports = {
    protect,
    isAdmin,
    isTeacher,
    isStudent,
    isTeacherOrAdmin
};