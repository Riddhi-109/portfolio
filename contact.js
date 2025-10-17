const express = require('express');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');
const router = express.Router();

// Contact form validation rules
const contactValidation = [
    body('name')
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ min: 2 })
        .withMessage('Name must be at least 2 characters')
        .trim()
        .escape(),
    
    body('email')
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail(),
    
    body('subject')
        .notEmpty()
        .withMessage('Subject is required')
        .isLength({ min: 5 })
        .withMessage('Subject must be at least 5 characters')
        .trim()
        .escape(),
    
    body('message')
        .notEmpty()
        .withMessage('Message is required')
        .isLength({ min: 10 })
        .withMessage('Message must be at least 10 characters')
        .trim()
        .escape()
];

// Contact page route
router.get('/', (req, res) => {
    res.render('contact', { 
        errors: [],
        success: false,
        formData: {},
        title: 'Contact - ' + res.locals.portfolio.name
    });
});

// Handle contact form submission
router.post('/', contactValidation, async (req, res) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.render('contact', { 
            errors: errors.array(),
            success: false,
            formData: req.body,
            title: 'Contact - ' + res.locals.portfolio.name
        });
    }

    try {
        const { name, email, subject, message } = req.body;
        
        // Save to database
        const newContact = new Contact({
            name: name,
            email: email,
            subject: subject,
            message: message
        });
        
        await newContact.save();
        
        res.render('contact', { 
            errors: [],
            success: true,
            formData: {},
            title: 'Contact - ' + res.locals.portfolio.name
        });
        
    } catch (error) {
        console.error('Contact form error:', error);
        res.render('contact', { 
            errors: [{ msg: 'An error occurred. Please try again later.' }],
            success: false,
            formData: req.body,
            title: 'Contact - ' + res.locals.portfolio.name
        });
    }
});

module.exports = router;