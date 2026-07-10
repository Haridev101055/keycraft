const asyncHandler = require("express-async-handler");
const Category = require("../models/Category");
const ApiError = require("../utils/ApiError");

const slugify = (text) =>
  text.toString().toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-");

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort("name");
  res.json({ success: true, data: categories });
});

// @desc    Create category
// @route   POST /api/categories
// @access  Admin
const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const existing = await Category.findOne({ name });
  if (existing) throw new ApiError(400, "Category already exists");

  const category = await Category.create({
    name,
    description,
    slug: slugify(name),
  });
  res.status(201).json({ success: true, data: category });
});

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Admin
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) throw new ApiError(404, "Category not found");
  await category.deleteOne();
  res.json({ success: true, data: {} });
});

module.exports = { getCategories, createCategory, deleteCategory };
