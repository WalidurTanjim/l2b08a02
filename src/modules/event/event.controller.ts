import { Request, Response } from "express";
import { eventService } from "./event.service";

// createEvent
const createEvent = async(req: Request, res: Response) => {
     const id = req?.user?.id;

     try{
          const result = await eventService?.createEvent(id, req?.body);
          // console.log("Result from event ctrl:", result);

          res.status(201).json({
               success: true,
               message: "Event created successfully",
               data: result?.rows[0]
          })
     }catch(err: any) {
          console.error("Create event error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

export const eventController = {
     createEvent,
}