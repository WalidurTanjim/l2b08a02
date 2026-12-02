"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingRoute = void 0;
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const booking_controller_1 = require("./booking.controller");
const router = express_1.default.Router();
router.post("/", (0, auth_middleware_1.default)("attendee", "organizer"), booking_controller_1.bookingController?.createBooking);
router.get("/", (0, auth_middleware_1.default)("attendee", "organizer"), booking_controller_1.bookingController?.getBookings);
router.patch("/:id", (0, auth_middleware_1.default)("attendee", "organizer"), booking_controller_1.bookingController?.cancelBooking);
exports.bookingRoute = router;
