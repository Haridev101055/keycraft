const express = require("express");
const { body } = require("express-validator");
const { addReview, deleteReview } = require("../controllers/reviewController");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

router.post(
  "/:productId",
  protect,
  [
    body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be 1-5"),
    body("comment").trim().notEmpty().withMessage("Comment is required"),
  ],
  validate,
  addReview
);

router.delete("/:id", protect, deleteReview);

module.exports = router;
