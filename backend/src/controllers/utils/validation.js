// backend/src/utils/validation.js

// Email validation
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// Password validation
const validatePassword = (password) => {
    return password.length >= 6;
};

// Phone validation
const validatePhone = (phone) => {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
};

// Name validation
const validateName = (name) => {
    return name && name.trim().length >= 2;
};

// Role validation
const validateRole = (role) => {
    const validRoles = ['admin', 'teacher', 'student'];
    return validRoles.includes(role);
};

// Export all validation functions
module.exports = {
    validateEmail,
    validatePassword,
    validatePhone,
    validateName,
    validateRole
};