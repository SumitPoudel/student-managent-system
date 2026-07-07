const { FeedbackForm, FeedbackResponse } = require('../models/Feedback');
const Subject = require('../models/Subject');
const { AppError } = require('./utils/errorHandler');

const createForm = async (req, res, next) => {
    try {
        const { title, description, targetTeacher, targetSubject, questions, openDate, closeDate } = req.body;

        if (!title || !questions || !Array.isArray(questions) || questions.length === 0) {
            return next(new AppError('Please provide title and at least one question', 400));
        }

        if (targetSubject) {
            const subject = await Subject.findById(targetSubject);
            if (!subject) {
                return next(new AppError('Subject not found', 404));
            }
        }

        const form = await FeedbackForm.create({
            title,
            description,
            targetTeacher: targetTeacher || undefined,
            targetSubject: targetSubject || undefined,
            questions,
            openDate: openDate || new Date(),
            closeDate: closeDate || undefined,
            status: 'active',
            createdBy: req.user._id
        });

        res.status(201).json({ status: 'success', data: { form } });
    } catch (error) {
        next(error);
    }
};

const getForms = async (req, res, next) => {
    try {
        const filter = {};

        if (req.user.role === 'teacher') {
            filter.targetTeacher = req.user._id;
        } else if (req.user.role === 'student') {
            filter.status = 'active';
            const now = new Date();
            filter.openDate = { $lte: now };
            filter.$or = [
                { closeDate: { $gte: now } },
                { closeDate: null }
            ];
        }

        const forms = await FeedbackForm.find(filter)
            .populate('targetTeacher', 'name email')
            .populate('targetSubject', 'name code')
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({ status: 'success', data: { forms } });
    } catch (error) {
        next(error);
    }
};

const getForm = async (req, res, next) => {
    try {
        const form = await FeedbackForm.findById(req.params.id)
            .populate('targetTeacher', 'name email')
            .populate('targetSubject', 'name code')
            .populate('createdBy', 'name');

        if (!form) {
            return next(new AppError('Feedback form not found', 404));
        }

        res.status(200).json({ status: 'success', data: { form } });
    } catch (error) {
        next(error);
    }
};

const updateForm = async (req, res, next) => {
    try {
        const { title, description, targetTeacher, targetSubject, questions, openDate, closeDate, status } = req.body;

        const form = await FeedbackForm.findById(req.params.id);
        if (!form) {
            return next(new AppError('Feedback form not found', 404));
        }

        if (title) form.title = title;
        if (description !== undefined) form.description = description;
        if (targetTeacher) form.targetTeacher = targetTeacher;
        if (targetSubject) form.targetSubject = targetSubject;
        if (questions) form.questions = questions;
        if (openDate) form.openDate = openDate;
        if (closeDate !== undefined) form.closeDate = closeDate;
        if (status) form.status = status;

        await form.save();

        res.status(200).json({ status: 'success', data: { form } });
    } catch (error) {
        next(error);
    }
};

const deleteForm = async (req, res, next) => {
    try {
        const form = await FeedbackForm.findByIdAndDelete(req.params.id);
        if (!form) {
            return next(new AppError('Feedback form not found', 404));
        }

        await FeedbackResponse.deleteMany({ form: req.params.id });

        res.status(200).json({ status: 'success', message: 'Feedback form deleted' });
    } catch (error) {
        next(error);
    }
};

const submitResponse = async (req, res, next) => {
    try {
        const { responses } = req.body;

        if (!responses || !Array.isArray(responses) || responses.length === 0) {
            return next(new AppError('Please provide responses', 400));
        }

        const form = await FeedbackForm.findById(req.params.id);
        if (!form) {
            return next(new AppError('Feedback form not found', 404));
        }

        if (form.status !== 'active') {
            return next(new AppError('This feedback form is not currently active', 400));
        }

        const now = new Date();
        if (form.openDate && now < form.openDate) {
            return next(new AppError('This feedback form is not yet open', 400));
        }
        if (form.closeDate && now > form.closeDate) {
            return next(new AppError('This feedback form has already closed', 400));
        }

        const response = await FeedbackResponse.create({
            form: form._id,
            responses
        });

        res.status(201).json({ status: 'success', message: 'Feedback submitted successfully' });
    } catch (error) {
        next(error);
    }
};

const getResponses = async (req, res, next) => {
    try {
        const form = await FeedbackForm.findById(req.params.id);
        if (!form) {
            return next(new AppError('Feedback form not found', 404));
        }

        const responses = await FeedbackResponse.find({ form: req.params.id })
            .sort({ submittedAt: -1 });

        const aggregated = form.questions.map(q => {
            const questionResponses = responses
                .map(r => r.responses.find(resp => resp.questionId.toString() === q._id.toString()))
                .filter(Boolean);

            const answerCounts = {};
            let totalRating = 0;
            let ratingCount = 0;

            questionResponses.forEach(r => {
                const key = String(r.answer);
                answerCounts[key] = (answerCounts[key] || 0) + 1;
                if (q.questionType === 'rating' && !isNaN(Number(r.answer))) {
                    totalRating += Number(r.answer);
                    ratingCount++;
                }
            });

            return {
                questionId: q._id,
                questionText: q.questionText,
                questionType: q.questionType,
                totalResponses: questionResponses.length,
                answerCounts,
                averageRating: ratingCount > 0 ? (totalRating / ratingCount).toFixed(1) : null
            };
        });

        res.status(200).json({
            status: 'success',
            data: {
                totalResponses: responses.length,
                aggregated
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createForm,
    getForms,
    getForm,
    updateForm,
    deleteForm,
    submitResponse,
    getResponses
};
