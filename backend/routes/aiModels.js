const express = require('express');
const AIModel = require('../models/AIModel');

const router = express.Router();

// GET /api/ai_models - Get all AI models
router.get('/', async (req, res) => {
  try {
    const aiModels = await AIModel.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: aiModels.length,
      data: aiModels
    });
  } catch (error) {
    console.error('Get AI models error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

// GET /api/ai_models/:id - Get single AI model
router.get('/:id', async (req, res) => {
  try {
    const aiModel = await AIModel.findById(req.params.id);
    
    if (!aiModel) {
      return res.status(404).json({
        success: false,
        message: 'AI Model not found'
      });
    }

    res.json({
      success: true,
      data: aiModel
    });
  } catch (error) {
    console.error('Get AI model error:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid AI Model ID'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
});

module.exports = router; 