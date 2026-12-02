"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_route_1 = require("./modules/auth/auth.route");
const event_route_1 = require("./modules/event/event.route");
const booking_route_1 = require("./modules/booking/booking.route");
const app = (0, express_1.default)();
// middlewares
app.use(express_1.default.json());
app.use(express_1.default.urlencoded());
// base route (for check)
app.get("/", (req, res) => {
    res.send("Hello PH_L2B8A2");
});
// auth api route
app.use("/api/v1", auth_route_1.authRoute);
// event api route
app.use("/api/v1/events", event_route_1.eventRoute);
// booking api route
app.use("/api/v1/bookings", booking_route_1.bookingRoute);
// 404 not found route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
});
exports.default = app;
