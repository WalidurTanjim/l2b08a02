import { Request, Response } from "express";
import { eventService } from "./event.service";

// createEvent
const createEvent = async(req: Request, res: Response) => {
     const id = await req.user?.id;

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

// getEvents 
const getEvents = async(req: Request, res: Response) => {
     try{
          const result = await eventService?.getEvents();

          if(result?.rowCount === 0) {
               return res.status(404).json({
                    success: false,
                    message: "Events not available"
               })
          }

          res.status(200).json({
               success: true,
               message: "Events retrieved successfully",
               data: result?.rows
          })
     }catch(err: any) {
          console.error("Get event error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

// getEventById
const getEventById = async(req: Request, res: Response) => {
     try{
          const result = await eventService?.getEventById(req?.params?.id as string);
          // console.log("Event result from ctrl:", result);

          if(result === null) {
               return res.status(404).json({
                    success: false,
                    message: "event not found"
               })
          }

          res.status(200).json({
               success: true,
               message: "Event retrieved successfully",
               data: result
          })
     }catch(err: any) {
          console.error("Get event error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

// updateEvent
const updateEvent = async(req: Request, res: Response) => {
     const userId = await req.user?.id;
     // console.log("UserId :", userId);

     try{
          const result = await eventService?.updateEvent(req?.params?.id as string, req?.body, userId as string);
          // console.log("Delete event from event ctrl:", result);

          if(result === null) {
               return res.status(400).json({
                    success: false,
                    message: "validation failed/empty body"
               })
          }

          if(result === undefined) {
               return res.status(403).json({
                    success: false,
                    message: "not the owner"
               })
          }

          if(result?.rows.length === 0) {
               res.status(404).json({
                    success: false,
                    message: "event not found"
               })
          }

          if(result?.rowCount === 1) {
               res.status(200).json({
                    success: true,
                    message: "Event updated successfully",
                    data: result?.rows[0]
               })
          }
     }catch(err: any) {
          console.error("Update event error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

// deleteEvent
const deleteEvent = async(req: Request, res: Response) => {
     try{
          const result = await eventService?.deleteEvent(req?.params?.id as string);

          if(result === null) {
               return res.status(404).json({
                    success: false,
                    message: "event not found"
               })
          }

          res.status(200).json({
               success: true,
               message: "Event deleted successfully",
               data: null
          })
     }catch(err: any) {
          console.error("Delete event error:", err); 

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

export const eventController = {
     createEvent,
     getEvents,
     getEventById,
     deleteEvent,
     updateEvent
}