const express = require('express');
const router = express.Router();
const { protect, isTeacherOrAdmin } = require('../middleware/auth');
const upload = require('../config/upload');
const {
    getMySubjects,
    createAssignment,
    getMyAssignments,
    getAssignment,
    deleteAssignment
} = require('../controllers/teacherController');
const {
    getForms,
    getForm
} = require('../controllers/feedbackController');

router.use(protect);
router.use(isTeacherOrAdmin);

router.get('/dashboard', (req, res) => {
    res.json({
        status: 'success',
        message: 'Welcome to Teacher Dashboard',
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

router.get('/subjects', getMySubjects);

router.get('/assignments', getMyAssignments);
router.get('/assignments/:id', getAssignment);
router.post('/assignments', upload.single('file'), createAssignment);
router.delete('/assignments/:id', deleteAssignment);

router.get('/feedback', getForms);
router.get('/feedback/:id', getForm);

module.exports = router;
