const mongoose = require('mongoose');

const aiModelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'AI Model name is required'],
    maxlength: [255, 'AI Model name cannot exceed 255 characters']
  },
  description: {
    type: String,
    required: [true, 'AI Model description is required']
  },
  model_type: {
    type: String,
    required: [true, 'Model type is required'],
    maxlength: [100, 'Model type cannot exceed 100 characters']
  },
  version: {
    type: String,
    required: [true, 'Version is required'],
    maxlength: [20, 'Version cannot exceed 20 characters']
  },
  framework: {
    type: String,
    required: [true, 'Framework is required'],
    maxlength: [100, 'Framework cannot exceed 100 characters']
  },
  parameters: {
    type: Number,
    required: [true, 'Parameters count is required']
  },
  thumbnail: {
    type: String
  },
  applications: {
    type: [String],
    required: [true, 'Applications are required']
  },
  accuracy: {
    type: Number,
    required: [true, 'Accuracy is required'],
    min: [0, 'Accuracy cannot be negative'],
    max: [100, 'Accuracy cannot exceed 100']
  },
  latency: {
    type: Number,
    required: [true, 'Latency is required'],
    min: [0, 'Latency cannot be negative']
  },
  throughput: {
    type: Number,
    required: [true, 'Throughput is required'],
    min: [0, 'Throughput cannot be negative']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('AIModel', aiModelSchema); 