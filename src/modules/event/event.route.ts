import express from "express"
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";

const router = express.Router();

router.post("/", auth("organizer"), eventController?.createEvent)

export const eventRoute = router;