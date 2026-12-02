import express from "express";
import auth from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";

const router = express.Router();

router.post("/", auth("attendee", "organizer"), bookingController?.createBooking)

export const bookingRoute = router;
