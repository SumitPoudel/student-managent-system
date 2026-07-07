const Course = require('../models/Course');
const Subject = require('../models/Subject');
const Assignment = require('../models/Assignment');
const User = require('../models/User');
const { AppError } = require('./utils/errorHandler');
const fs = require('fs');
const path = require('path');

const generateMinimalPdf = (title) => {
    const content = `
%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 44 >>
stream
BT /F1 24 Tf 100 700 Td (${title}) Tj ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000267 00000 n 
0000000360 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
416
%%EOF`;
    return Buffer.from(content);
};

const seedCourses = [
    { name: 'Data Science', code: 'DS101', duration: 2, description: 'Data Science course covering statistics, ML, and data analysis' },
    { name: 'Operating System', code: 'OS101', duration: 2, description: 'Operating System concepts including process management, memory management' },
    { name: 'Computer Graphics', code: 'CG101', duration: 1, description: 'Computer Graphics fundamentals and rendering techniques' },
    { name: 'Data Structures & Algorithms', code: 'DSA101', duration: 2, description: 'Data Structures and Algorithms' },
    { name: 'Python Programming', code: 'PY101', duration: 1, description: 'Python programming language fundamentals' },
    { name: 'Object Oriented Programming', code: 'OOP101', duration: 1, description: 'Object Oriented Programming concepts using C++/Java' }
];

const seedSubjects = [
    { name: 'Introduction to Data Science', code: 'DS101', semester: 1, creditHours: 3 },
    { name: 'Machine Learning', code: 'DS201', semester: 2, creditHours: 4 },
    { name: 'OS Fundamentals', code: 'OS101', semester: 1, creditHours: 3 },
    { name: 'Advanced OS', code: 'OS201', semester: 2, creditHours: 3 },
    { name: 'CG Fundamentals', code: 'CG101', semester: 1, creditHours: 3 },
    { name: 'DSA Fundamentals', code: 'DSA101', semester: 1, creditHours: 4 },
    { name: 'Advanced DSA', code: 'DSA201', semester: 2, creditHours: 3 },
    { name: 'Python Basics', code: 'PY101', semester: 1, creditHours: 3 },
    { name: 'OOP Concepts', code: 'OOP101', semester: 1, creditHours: 3 }
];

const seedAssignmentData = [
    { subjectCode: 'DS101', title: 'Data Preprocessing Assignment', description: 'Clean and preprocess the given dataset using Python' },
    { subjectCode: 'DS101', title: 'Exploratory Data Analysis', description: 'Perform EDA on the Titanic dataset and visualize findings' },
    { subjectCode: 'DS201', title: 'Linear Regression Model', description: 'Implement linear regression from scratch' },
    { subjectCode: 'DS201', title: 'Classification Problem', description: 'Build a classification model using decision trees' },
    { subjectCode: 'OS101', title: 'Process Scheduling Algorithms', description: 'Implement FCFS, SJF, and Round Robin scheduling' },
    { subjectCode: 'OS101', title: 'Memory Management', description: 'Simulate paging and segmentation techniques' },
    { subjectCode: 'OS201', title: 'File System Implementation', description: 'Design a simple file system with basic operations' },
    { subjectCode: 'CG101', title: 'Line Drawing Algorithms', description: 'Implement DDA and Bresenham line drawing algorithms' },
    { subjectCode: 'CG101', title: '3D Transformations', description: 'Implement translation, rotation, and scaling in 3D' },
    { subjectCode: 'DSA101', title: 'Linked List Implementation', description: 'Implement singly and doubly linked lists' },
    { subjectCode: 'DSA101', title: 'Sorting Algorithms', description: 'Implement Quick Sort, Merge Sort, and Heap Sort' },
    { subjectCode: 'DSA201', title: 'Graph Algorithms', description: 'Implement BFS, DFS, and Dijkstra algorithm' },
    { subjectCode: 'DSA201', title: 'Hash Table Implementation', description: 'Implement a hash table with collision handling' },
    { subjectCode: 'PY101', title: 'Python Functions & Modules', description: 'Create reusable functions and modules in Python' },
    { subjectCode: 'PY101', title: 'File I/O Operations', description: 'Read and write files using Python' },
    { subjectCode: 'OOP101', title: 'Class Design', description: 'Design classes for a library management system' },
    { subjectCode: 'OOP101', title: 'Inheritance & Polymorphism', description: 'Demonstrate inheritance and polymorphism with examples' }
];

const seedData = async (req, res, next) => {
    try {
        const admin = req.user;

        const createdCourses = {};
        for (const courseData of seedCourses) {
            const existing = await Course.findOne({ code: courseData.code });
            if (existing) {
                createdCourses[courseData.code] = existing;
                continue;
            }
            const course = await Course.create(courseData);
            createdCourses[courseData.code] = course;
        }

        const courseCodeMap = {
            'DS101': 'DS101', 'DS201': 'DS101',
            'OS101': 'OS101', 'OS201': 'OS101',
            'CG101': 'CG101',
            'DSA101': 'DSA101', 'DSA201': 'DSA101',
            'PY101': 'PY101',
            'OOP101': 'OOP101'
        };

        const createdSubjects = {};
        for (const subData of seedSubjects) {
            const existing = await Subject.findOne({ code: subData.code });
            if (existing) {
                createdSubjects[subData.code] = existing;
                continue;
            }
            const courseCode = courseCodeMap[subData.code];
            const subject = await Subject.create({
                ...subData,
                course: createdCourses[courseCode]._id
            });
            createdSubjects[subData.code] = subject;
        }

        const uploadsDir = path.join(__dirname, '../../uploads/assignments');
        if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
        }

        let assignmentsCreated = 0;
        for (const assignData of seedAssignmentData) {
            const subject = createdSubjects[assignData.subjectCode];
            if (!subject) continue;

            const existing = await Assignment.findOne({ title: assignData.title, subject: subject._id });
            if (existing) continue;

            const fileName = `${assignData.subjectCode}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}.pdf`;
            const filePath = path.join(uploadsDir, fileName);
            const pdfBuffer = generateMinimalPdf(assignData.title);
            fs.writeFileSync(filePath, pdfBuffer);

            const deadline = new Date();
            deadline.setDate(deadline.getDate() + 14);

            const assignment = await Assignment.create({
                title: assignData.title,
                description: assignData.description,
                subject: subject._id,
                createdBy: admin._id,
                attachments: [{
                    fileName: fileName,
                    fileUrl: `/uploads/assignments/${fileName}`,
                    fileType: 'application/pdf'
                }],
                maxMarks: 100,
                deadline,
                status: 'open',
                allowResubmission: false
            });
            assignmentsCreated++;
        }

        res.status(200).json({
            status: 'success',
            message: 'Data seeded successfully',
            data: {
                courses: Object.keys(createdCourses).length,
                subjects: Object.keys(createdSubjects).length,
                assignments: assignmentsCreated
            }
        });
    } catch (error) {
        next(error);
    }
};

const createCourse = async (req, res, next) => {
    try {
        const { name, code, duration, description } = req.body;
        if (!name || !code || !duration) {
            return next(new AppError('Please provide name, code, and duration', 400));
        }
        const existing = await Course.findOne({ code: code.toUpperCase() });
        if (existing) {
            return next(new AppError('Course with this code already exists', 400));
        }
        const course = await Course.create({ name, code, duration, description });
        res.status(201).json({ status: 'success', data: { course } });
    } catch (error) {
        next(error);
    }
};

const getCourses = async (req, res, next) => {
    try {
        const courses = await Course.find().sort({ name: 1 });
        res.status(200).json({ status: 'success', data: { courses } });
    } catch (error) {
        next(error);
    }
};

const updateCourse = async (req, res, next) => {
    try {
        const { name, code, duration, description } = req.body;
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            { name, code, duration, description },
            { new: true, runValidators: true }
        );
        if (!course) {
            return next(new AppError('Course not found', 404));
        }
        res.status(200).json({ status: 'success', data: { course } });
    } catch (error) {
        next(error);
    }
};

const deleteCourse = async (req, res, next) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) {
            return next(new AppError('Course not found', 404));
        }
        res.status(200).json({ status: 'success', message: 'Course deleted' });
    } catch (error) {
        next(error);
    }
};

const createSubject = async (req, res, next) => {
    try {
        const { name, code, course, semester, creditHours } = req.body;
        if (!name || !code || !course || !semester) {
            return next(new AppError('Please provide name, code, course, and semester', 400));
        }
        const existing = await Subject.findOne({ code: code.toUpperCase() });
        if (existing) {
            return next(new AppError('Subject with this code already exists', 400));
        }
        const subject = await Subject.create({ name, code, course, semester, creditHours });
        const populated = await Subject.findById(subject._id).populate('course', 'name code');
        res.status(201).json({ status: 'success', data: { subject: populated } });
    } catch (error) {
        next(error);
    }
};

const getSubjects = async (req, res, next) => {
    try {
        const subjects = await Subject.find().populate('course', 'name code').sort({ name: 1 });
        res.status(200).json({ status: 'success', data: { subjects } });
    } catch (error) {
        next(error);
    }
};

const updateSubject = async (req, res, next) => {
    try {
        const { name, code, course, semester, creditHours } = req.body;
        const subject = await Subject.findByIdAndUpdate(
            req.params.id,
            { name, code, course, semester, creditHours },
            { new: true, runValidators: true }
        ).populate('course', 'name code');
        if (!subject) {
            return next(new AppError('Subject not found', 404));
        }
        res.status(200).json({ status: 'success', data: { subject } });
    } catch (error) {
        next(error);
    }
};

const deleteSubject = async (req, res, next) => {
    try {
        const subject = await Subject.findByIdAndDelete(req.params.id);
        if (!subject) {
            return next(new AppError('Subject not found', 404));
        }
        res.status(200).json({ status: 'success', message: 'Subject deleted' });
    } catch (error) {
        next(error);
    }
};

const getUsers = async (req, res, next) => {
    try {
        const { role, status } = req.query;
        const filter = {};
        if (role) filter.role = role;
        if (status) filter.status = status;
        const users = await User.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ status: 'success', data: { users } });
    } catch (error) {
        next(error);
    }
};

const createUser = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return next(new AppError('Please provide all required fields', 400));
        }
        const existing = await User.findOne({ email });
        if (existing) {
            return next(new AppError('User with this email already exists', 400));
        }
        const bcrypt = require('bcryptjs');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = await User.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role,
            status: 'active'
        });
        res.status(201).json({ status: 'success', data: { user } });
    } catch (error) {
        next(error);
    }
};

const updateUser = async (req, res, next) => {
    try {
        const { name, email, role, status } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) {
            return next(new AppError('User not found', 404));
        }
        if (name) user.name = name;
        if (email) user.email = email;
        if (role) user.role = role;
        if (status) user.status = status;
        await user.save();
        res.status(200).json({ status: 'success', data: { user } });
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return next(new AppError('User not found', 404));
        }
        res.status(200).json({ status: 'success', message: 'User deleted' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    seedData,
    createCourse,
    getCourses,
    updateCourse,
    deleteCourse,
    createSubject,
    getSubjects,
    updateSubject,
    deleteSubject,
    getUsers,
    createUser,
    updateUser,
    deleteUser
};
