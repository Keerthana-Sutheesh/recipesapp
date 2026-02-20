require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const recipeRoutes = require('./routes/recipeRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5004;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Recipe API is running.'
  });
});

app.use('/api/recipes', recipeRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running at port number ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  });
