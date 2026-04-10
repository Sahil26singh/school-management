const { body, query, validationResult } = require("express-validator");

// ─── Reusable validation error handler ───────────────────────────────────────
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

// ─── Add School Validators ────────────────────────────────────────────────────
const validateAddSchool = [
  body("name")
    .trim()
    .notEmpty().withMessage("School name is required")
    .isLength({ min: 2, max: 255 }).withMessage("Name must be between 2 and 255 characters"),

  body("address")
    .trim()
    .notEmpty().withMessage("Address is required")
    .isLength({ min: 5, max: 500 }).withMessage("Address must be between 5 and 500 characters"),

  body("latitude")
    .notEmpty().withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 }).withMessage("Latitude must be a valid number between -90 and 90"),

  body("longitude")
    .notEmpty().withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 }).withMessage("Longitude must be a valid number between -180 and 180"),

  handleValidationErrors,
];

// ─── List Schools Validators ──────────────────────────────────────────────────
const validateListSchools = [
  query("latitude")
    .notEmpty().withMessage("User latitude is required")
    .isFloat({ min: -90, max: 90 }).withMessage("Latitude must be a valid number between -90 and 90"),

  query("longitude")
    .notEmpty().withMessage("User longitude is required")
    .isFloat({ min: -180, max: 180 }).withMessage("Longitude must be a valid number between -180 and 180"),

  handleValidationErrors,
];

module.exports = { validateAddSchool, validateListSchools };
