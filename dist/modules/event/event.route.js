"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventRoute = void 0;
const express_1 = __importDefault(require("express"));
const event_controller_1 = require("./event.controller");
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = express_1.default.Router();
router.post("/", (0, auth_middleware_1.default)("organizer"), event_controller_1.eventController?.createEvent);
router.get("/", event_controller_1.eventController?.getEvents);
router.get("/:id", event_controller_1.eventController?.getEventById);
router.patch("/:id", (0, auth_middleware_1.default)("organizer"), event_controller_1.eventController?.updateEvent);
router.delete("/:id", event_controller_1.eventController?.deleteEvent);
exports.eventRoute = router;
