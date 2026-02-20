const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required.'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters.']
    },
    description: {
      type: String,
      required: [true, 'Description is required.'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters.']
    },
    ingredients: {
      type: [String],
      required: [true, 'At least one ingredient is required.'],
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length > 0;
        },
        message: 'At least one ingredient is required.'
      }
    },
    instructions: {
      type: String,
      required: [true, 'Instructions are required.'],
      trim: true,
      maxlength: [5000, 'Instructions cannot exceed 5000 characters.']
    },
    prepTimeMinutes: {
      type: Number,
      min: [0, 'Preparation time cannot be negative.'],
      default: 0
    },
    cookTimeMinutes: {
      type: Number,
      min: [0, 'Cooking time cannot be negative.'],
      default: 0
    },
    servings: {
      type: Number,
      min: [1, 'Servings must be at least 1.'],
      default: 1
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

module.exports = mongoose.model('Recipe', recipeSchema);
