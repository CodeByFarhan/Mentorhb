const express = require("express");
const {
  createAvailabilityValidation,
} = require("../../validations/availability.validation");
const availabilityController = require("../../controllers/availability.controller");
const asyncHandler = require("../../helper/asyncHandler");
const validate = require("../../middleware/validate");
const authMiddleware = require("../../middleware/auth");

const router = express.Router();
//Create Availability (Mentor Only)
router.post(
  "/",
  authMiddleware.protect,
  authMiddleware.restrictTo("mentor"),
  validate(createAvailabilityValidation),
  asyncHandler(availabilityController.createAvailability)
);

//Get Availability (Mentor Only)
router.get(
  "/",
  authMiddleware.protect,
  authMiddleware.restrictTo("mentor"),
  asyncHandler(availabilityController.getAvailability)
);

//Get Next 14 Days Availability (Any Authenticated User)
router.get(
  "/:mentorId",
  authMiddleware.protect,
  asyncHandler(availabilityController.getNext14DaysAvailability)
);

module.exports = router;
