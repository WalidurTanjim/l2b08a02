import { Request, Response } from "express";
import { bookingService } from "./booking.service";

// createBooking
const createBooking = async(req: Request, res: Response) => {
     const userID = req?.user?.id;
     const { event_id, tickets_booked } = req?.body;

     try{
          const result = await bookingService?.createBooking(event_id, tickets_booked, userID);

          if(result === null) {
               return res.status(404).json({
                    success: false,
                    message: "404 Not Found"
               })
          }

          if(result === undefined) {
               return res.status(403).json({
                    success: false,
                    message: "organizers cannot book their own events"
               })
          }

          if(result === "date_passed") {
               return res.status(400).json({
                    success: false,
                    message: "400 Bad Request"
               })
          }

          if(result === "bad_request") {
               return res.status(400).json({
                    success: false,
                    message: "Insufficient seats"
               })
          }

          res.status(201).json({
               success: true,
               message: "Tickets booked successfully",
               data: result?.rows[0]
          })

          // console.log("Booking result form booking ctrl:", result)
     }catch(err: any) {
          console.error("Get event error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

export const bookingController = {
     createBooking,
}
