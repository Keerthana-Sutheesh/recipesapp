# Recipes CRUD API (Node.js + Express + Mongoose)

A complete CRUD API for managing recipes, built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** following the **MVC pattern**.

## Features

- Create a recipe (`createRecipe`)
- Get all recipes (`getAllRecipes`)
- Get recipe by ID (`getRecipeById`)
- Update recipe by ID (`updateRecipe`)
- Delete recipe by ID (`deleteRecipe`)
- Input validation and centralized error handling
- Postman documentation with sample requests and responses


## Prerequisites

- Node.js
- MongoDB

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
copy .env
```

3. Update `.env` values if needed:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/recipes_db
```

4. Start in development mode:

```bash
npm run dev
```


## Base URL

`http://localhost:5000`

## API Endpoints

### 1) Create Recipe

- **Method:** `POST`
- **URL:** `/api/recipes`

Sample request body:

```json
{
  "title": "Classic Pancakes",
  "description": "Fluffy homemade pancakes",
  "ingredients": ["2 cups flour", "2 eggs", "1.5 cups milk", "1 tbsp sugar"],
  "instructions": "Mix ingredients, rest batter for 10 minutes, cook on medium heat.",
  "prepTimeMinutes": 10,
  "cookTimeMinutes": 15,
  "servings": 4
}
```

Sample success response:

```json
{
  "success": true,
  "message": "Recipe created successfully.",
  "data": {
    "_id": "65e3f2a15fa2bff9e3db0c10",
    "title": "Classic Pancakes"
  }
}
```

### 2) Get All Recipes

- **Method:** `GET`
- **URL:** `/api/recipes`

Sample success response:

```json
{
  "success": true,
  "message": "Recipes fetched successfully.",
  "data": []
}
```

### 3) Get Recipe By ID

- **Method:** `GET`
- **URL:** `/api/recipes/:id`

Sample success response:

```json
{
  "success": true,
  "message": "Recipe fetched successfully.",
  "data": {
    "_id": "65e3f2a15fa2bff9e3db0c10",
    "title": "Classic Pancakes"
  }
}
```

### 4) Update Recipe

- **Method:** `PUT`
- **URL:** `/api/recipes/:id`

Sample request body:

```json
{
  "description": "Fluffy homemade pancakes with vanilla",
  "cookTimeMinutes": 18
}
```

Sample success response:

```json
{
  "success": true,
  "message": "Recipe updated successfully.",
  "data": {
    "_id": "65e3f2a15fa2bff9e3db0c10",
    "description": "Fluffy homemade pancakes with vanilla"
  }
}
```

### 5) Delete Recipe

- **Method:** `DELETE`
- **URL:** `/api/recipes/:id`

Sample success response:

```json
{
  "success": true,
  "message": "Recipe deleted successfully."
}
```

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Validation error.",
  "errors": ["title is required."]
}
```

Also handled:

- Invalid MongoDB ObjectId
- Mongoose validation errors
- Not found routes
- Generic server errors

## Postman Documentation

Import this file into Postman:

- `docs/Recipes-CRUD-API.postman_collection.json`

It includes:

- All CRUD endpoints
- Sample payloads
- Example success responses
- Environment variables (`baseUrl`, `recipeId`)
