const express = require("express");
const { body } = require("express-validator");
const {
  getCategories,
  createCategory,
  deleteCategory,
} = require("../controllers/categoryController");
const { protect } = require("../middleware/auth");
const { adminOnly } = require("../middleware/admin");
const validate = require("../middleware/validate");

const router = express.Router();

router.get("/", getCategories);
router.post(
  "/",
  protect,
  adminOnly,
  [body("name").trim().notEmpty().withMessage("Name is required")],
  validate,
  createCategory
);
router.delete("/:id", protect, adminOnly, deleteCategory);

module.exports = router;
