const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    unique: true,
    maxlength: [100, 'Category name cannot exceed 100 characters']
  }
}, {
  timestamps: true
});

const projectSchema = new mongoose.Schema({
  client: {
    type: String,
    required: [true, 'Client name is required'],
    maxlength: [200, 'Client name cannot exceed 200 characters']
  },
  title: {
    type: String,
    required: [true, 'Project title is required'],
    maxlength: [200, 'Project title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required']
  },
  logo: {
    type: String
  },
  image1: {
    type: String
  },
  image2: {
    type: String
  },
  image3: {
    type: String
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  link: {
    type: String,
    match: [/^https?:\/\/.+/, 'Please enter a valid URL']
  },
  date_start: {
    type: Date,
    required: [true, 'Start date is required']
  },
  date_end: {
    type: Date,
    required: [true, 'End date is required']
  }
}, {
  timestamps: true
});

// Virtual for project duration
projectSchema.virtual('project_duration').get(function() {
  if (this.date_start && this.date_end) {
    const diffTime = Math.abs(this.date_end - this.date_start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }
  return 0;
});

// Ensure virtual fields are serialized
projectSchema.set('toJSON', { virtuals: true });
projectSchema.set('toObject', { virtuals: true });

const Category = mongoose.model('Category', categorySchema);
const Project = mongoose.model('Project', projectSchema);

module.exports = { Category, Project }; 