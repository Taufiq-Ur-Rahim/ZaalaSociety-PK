const express = require('express');
const { body, validationResult } = require('express-validator');
const ContactForm = require('../models/ContactForm');

const router = express.Router();

// GET /api/contact-us - Get all contact form submissions
router.get('/', async (req, res) => {
  try {
    const contactForms = await ContactForm.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: contactForms.length,
      data: contactForms
    });
  } catch (error) {
    console.error('Error fetching contact forms:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// Validation middleware
const validateContactForm = [
  body('fullname')
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Full name is required and must be between 1 and 50 characters'),
  body('subject')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Subject is required and must be between 1 and 100 characters'),
  body('message')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Message is required and must be between 1 and 1000 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address')
];

// POST /api/contact-us - Create new contact form submission
router.post('/', validateContactForm, async (req, res) => {
  console.log('Contact form request received:', req.method, req.url);
  console.log('Request body:', req.body);
  console.log('Request headers:', req.headers);
  
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { fullname, subject, message, email } = req.body;

    const contactForm = new ContactForm({
      fullname,
      subject,
      message,
      email
    });

    await contactForm.save();

    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: contactForm
    });

  } catch (error) {
    console.error('Contact form submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

module.exports = router; 