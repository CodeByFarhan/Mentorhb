const express = require("express");
const bookingController = require("../../controllers/booking.controller");
const asyncHandler = require("../../helper/asyncHandler");
const validate = require("../../middleware/validate");

const auth = require("../../middleware/auth");
const {
  initiateBookingValidation,
} = require("../../validations/booking.validation");

const router = express.Router();
//Initiate Booking & Payment
router.post(
  "/initiate-booking",
  validate(initiateBookingValidation),
  auth.protect,
  asyncHandler(bookingController.initiateBookingAndPayment)
);

router.get("/", auth.protect, asyncHandler(bookingController.getBookings)); //Get All Bookings for Logged-in User
//Get Mentor Bookings (Mentor Only)
router.get(
  "/mentor",
  auth.protect,
  auth.restrictTo("mentor"),
  asyncHandler(bookingController.getMentorBookings)
);

module.exports = router;
