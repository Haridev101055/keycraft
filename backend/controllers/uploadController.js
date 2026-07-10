const ApiError = require("../utils/ApiError");

// @desc    Upload a product image
// @route   POST /api/upload
// @access  Admin
const uploadImage = (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "No file uploaded");
  }
  const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  res.status(201).json({ success: true, data: { url } });
};

module.exports = { uploadImage };
