const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');
const { sendSuccess } = require('../views/recipeView');

const normalizeIngredients = (ingredients) => {
  if (!Array.isArray(ingredients)) {
    return ingredients;
  }

  return ingredients
    .map((item) => (typeof item === 'string' ? item.trim() : item))
    .filter((item) => Boolean(item));
};

const validateRecipePayload = (payload, isUpdate = false) => {
  const errors = [];
  const requiredFields = ['title', 'description', 'ingredients', 'instructions'];

  if (!isUpdate) {
    requiredFields.forEach((field) => {
      if (payload[field] === undefined || payload[field] === null || payload[field] === '') {
        errors.push(`${field} is required.`);
      }
    });
  }

  if (payload.ingredients !== undefined) {
    if (!Array.isArray(payload.ingredients) || payload.ingredients.length === 0) {
      errors.push('ingredients must be a non-empty array of strings.');
    } else {
      const invalidIngredient = payload.ingredients.some(
        (item) => typeof item !== 'string' || item.trim().length === 0
      );
      if (invalidIngredient) {
        errors.push('ingredients must contain non-empty strings only.');
      }
    }
  }

  ['prepTimeMinutes', 'cookTimeMinutes', 'servings'].forEach((field) => {
    if (payload[field] !== undefined) {
      if (typeof payload[field] !== 'number' || Number.isNaN(payload[field])) {
        errors.push(`${field} must be a number.`);
      }
    }
  });

  return errors;
};

const createRecipe = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
      ingredients: normalizeIngredients(req.body.ingredients)
    };

    const errors = validateRecipePayload(payload);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation error.', errors });
    }

    const recipe = await Recipe.create(payload);
    return sendSuccess(res, 201, 'Recipe created successfully.', recipe);
  } catch (error) {
    return next(error);
  }
};

const getAllRecipes = async (_req, res, next) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    return sendSuccess(res, 200, 'Recipes fetched successfully.', recipes);
  } catch (error) {
    return next(error);
  }
};

const getRecipeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid recipe ID.' });
    }

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found.' });
    }

    return sendSuccess(res, 200, 'Recipe fetched successfully.', recipe);
  } catch (error) {
    return next(error);
  }
};

const updateRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid recipe ID.' });
    }

    const payload = {
      ...req.body,
      ingredients:
        req.body.ingredients !== undefined
          ? normalizeIngredients(req.body.ingredients)
          : req.body.ingredients
    };

    const errors = validateRecipePayload(payload, true);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation error.', errors });
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    });

    if (!updatedRecipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found.' });
    }

    return sendSuccess(res, 200, 'Recipe updated successfully.', updatedRecipe);
  } catch (error) {
    return next(error);
  }
};

const deleteRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid recipe ID.' });
    }

    const deletedRecipe = await Recipe.findByIdAndDelete(id);

    if (!deletedRecipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found.' });
    }

    return sendSuccess(res, 200, 'Recipe deleted successfully.');
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe
};
