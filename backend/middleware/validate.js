const { validationResult } = require("express-validator");
const ApiError = require("../utils/ApiError");

// Run after an array of express-validator checks; throws a 400 with the
// first validation message if any check failed.
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, errors.array()[0].msg);
  }
  next();
};

module.exports = validate;
