const express = require('express');
const router = express.Router();
const { protect, isStudent } = require('../middleware/auth');
const {
    getAssignments,
    downloadAssignment
} = require('../controllers/studentController');
const {
    applyCourse,
    getMyEnrollments,
    getAvailableCourses,
    cancelEnrollment
} = require('../controllers/enrollmentController');
const {
    getForms,
    getForm,
    submitResponse
} = require('../controllers/feedbackController');

router.use(protect);
router.use(isStudent);

router.get('/dashboard', (req, res) => {
    res.json({
        status: 'success',
        message: 'Welcome to Student Dashboard',
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

router.get('/assignments', getAssignments);
router.get('/assignments/:id/download/:fileIndex', downloadAssignment);

router.post('/enroll', applyCourse);
router.get('/enrollments', getMyEnrollments);
router.get('/courses/available', getAvailableCourses);
router.delete('/enrollments/:id', cancelEnrollment);

router.get('/feedback', getForms);
router.get('/feedback/:id', getForm);
router.post('/feedback/:id/respond', submitResponse);

module.exports = router;
