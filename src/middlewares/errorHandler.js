const { sendError } = require('../views/recipeView');

const notFoundHandler = (_req, res) => {
  return sendError(res, 404, 'Route not found.');
};

const errorHandler = (error, _req, res, _next) => {
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((err) => err.message);
    return sendError(res, 400, 'Validation error.', errors);
  }

  if (error.name === 'CastError') {
    return sendError(res, 400, 'Invalid identifier format.');
  }

  console.error(error);
  return sendError(res, error.statusCode || 500, error.message || 'Internal server error.');
};

module.exports = {
  notFoundHandler,
  errorHandler
};
