const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const dataFile = path.join(__dirname, "../data", "recipes.json");

// ✅ Task 1: Add a new recipe
router.post("/", (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  // Validate required fields
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // Read current recipes
  const recipes = JSON.parse(fs.readFileSync(dataFile, "utf-8"));

  // Create new recipe
  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime,
    difficulty: difficulty || "medium",
  };

  // Save to file
  recipes.push(newRecipe);
  fs.writeFileSync(dataFile, JSON.stringify(recipes, null, 2));

  res.status(201).json(newRecipe);
});

// ✅ Task 2: Get all recipes
router.get("/", (req, res) => {
  try {
    const recipes = JSON.parse(fs.readFileSync(dataFile, "utf-8"));
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: "Error reading recipes" });
  }
});

module.exports = router;
