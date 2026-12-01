import express from "express"
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";

const router = express.Router();

router.post("/", auth("organizer"), eventController?.createEvent)
router.get("/", eventController?.getEvents)
router.get("/:id", eventController?.getEventById)
router.delete("/:id", eventController?.deleteEvent)

export const eventRoute = router;