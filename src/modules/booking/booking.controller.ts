import { Request, Response } from "express";
import { bookingService } from "./booking.service";

// createBooking
const createBooking = async(req: Request, res: Response) => {
     const userID = await req.user?.id;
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
          console.error("Create booking error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

// getBookings
const getBookings = async(req: Request, res: Response) => {
     const req_user_id = await req.user?.id;

     try{
          const result = await bookingService?.getBookings(req_user_id);

          if(result === null) {
               return res.status(404).json({
                    success: false,
                    message: "Bookings not found"
               })
          }

          if(result === undefined) {
               return res.status(401).json({
                    success: false,
                    message: "Invalid token"
               })
          }

          res.status(200).json({
               success: true,
               message: "Bookings retrieved successfully", 
               data: result
          })
     }catch(err: any) {
          console.error("Get bookings error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

// cancelBooking
const cancelBooking = async (req: Request, res: Response) => {
     const booking_id = req?.params?.id;
     const req_user_id = await req.user?.id;

     try {
          const result = await bookingService?.cancelBooking(
               booking_id as string,
               req_user_id
          );

          if (result === "invalid_id") {
               return res.status(400).json({
                    success: false,
                    message: "Invalid booking id",
               });
          }

          if (result === null) {
               return res.status(404).json({
                    success: false,
                    message: "Booking not found",
               });
          }

          if (result === undefined) {
               return res.status(403).json({
                    success: false,
                    message: "Forbidden",
               });
          }

          if (result === "conflict") {
               return res.status(409).json({
                    success: false,
                    message: "Booking is already cancelled",
               });
          }

          if (result === "date_passed") {
               return res.status(400).json({
                    success: false,
                    message: "A booking cannot be cancelled after the event has started",
               });
          }

          res.status(200).json({
               success: true,
               message: "Booking cancelled successfully",
               data: result?.rows[0],
          });
     } catch (err: any) {
          console.error("Cancel booking error:", err);

          res.status(500).json({
               success: false,
               message: err?.message,
          });
     }
};

export const bookingController = {
     createBooking,
     getBookings,
     cancelBooking
}
