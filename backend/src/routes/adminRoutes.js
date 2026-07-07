const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middleware/auth');
const {
    createCourse,
    getCourses,
    updateCourse,
    deleteCourse,
    seedData,
    createSubject,
    getSubjects,
    updateSubject,
    deleteSubject,
    getUsers,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/adminController');
const {
    getAllEnrollments,
    reviewEnrollment
} = require('../controllers/enrollmentController');
const {
    createForm,
    getForms,
    getForm,
    updateForm,
    deleteForm,
    getResponses
} = require('../controllers/feedbackController');

router.use(protect);
router.use(isAdmin);

router.get('/dashboard', (req, res) => {
    res.json({
        status: 'success',
        message: 'Welcome to Admin Dashboard',
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
});

router.post('/courses', createCourse);
router.get('/courses', getCourses);
router.put('/courses/:id', updateCourse);
router.delete('/courses/:id', deleteCourse);

router.post('/seed', seedData);

router.get('/users', getUsers);
router.post('/users', createUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

router.get('/subjects', getSubjects);
router.post('/subjects', createSubject);
router.put('/subjects/:id', updateSubject);
router.delete('/subjects/:id', deleteSubject);

router.get('/enrollments', getAllEnrollments);
router.put('/enrollments/:id/review', reviewEnrollment);

router.post('/feedback', createForm);
router.get('/feedback', getForms);
router.get('/feedback/:id', getForm);
router.put('/feedback/:id', updateForm);
router.delete('/feedback/:id', deleteForm);
router.get('/feedback/:id/responses', getResponses);

module.exports = router;
