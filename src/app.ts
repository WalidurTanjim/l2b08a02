import express, { Request, Response } from "express";
import { authRoute } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/event/event.route";
import { bookingRoute } from "./modules/booking/booking.route";

const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded());

// base route (for check)
app.get("/", (req: Request, res: Response) => {
     res.send("Hello PH_L2B8A2")
})

// auth api route
app.use("/api/v1", authRoute);

// event api route
app.use("/api/v1/events", eventRoute)

// booking api route
app.use("/api/v1/bookings", bookingRoute)

// 404 not found route
app.use((req: Request, res: Response) => {
     res.status(404).json({
          success: false,
          message: `Route not found: ${req.method} ${req.originalUrl}`
     })
})

export default app;
