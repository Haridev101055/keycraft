const ApiError = require("../utils/ApiError");

// Must run after `protect`. Restricts route to users with role "admin".
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  throw new ApiError(403, "Not authorized as an admin");
};

module.exports = { adminOnly };
