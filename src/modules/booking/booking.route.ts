import express from "express";
import auth from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";

const router = express.Router();

router.post("/", auth("attendee", "organizer"), bookingController?.createBooking)
router.get("/", auth("attendee", "organizer"), bookingController?.getBookings)
router.patch("/:id", auth("attendee", "organizer"), bookingController?.cancelBooking)

export const bookingRoute = router;
