"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventController = void 0;
const event_service_1 = require("./event.service");
// createEvent
const createEvent = async (req, res) => {
    const id = await req.user?.id;
    try {
        const result = await event_service_1.eventService?.createEvent(id, req?.body);
        // console.log("Result from event ctrl:", result);
        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result?.rows[0]
        });
    }
    catch (err) {
        console.error("Create event error:", err);
        res.status(500).json({
            success: false,
            message: err?.message
        });
    }
};
// getEvents 
const getEvents = async (req, res) => {
    try {
        const result = await event_service_1.eventService?.getEvents();
        if (result?.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Events not available"
            });
        }
        res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result?.rows
        });
    }
    catch (err) {
        console.error("Get event error:", err);
        res.status(500).json({
            success: false,
            message: err?.message
        });
    }
};
// getEventById
const getEventById = async (req, res) => {
    try {
        const result = await event_service_1.eventService?.getEventById(req?.params?.id);
        // console.log("Event result from ctrl:", result);
        if (result === null) {
            return res.status(404).json({
                success: false,
                message: "event not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: result
        });
    }
    catch (err) {
        console.error("Get event error:", err);
        res.status(500).json({
            success: false,
            message: err?.message
        });
    }
};
// updateEvent
const updateEvent = async (req, res) => {
    const userId = await req.user?.id;
    // console.log("UserId :", userId);
    try {
        const result = await event_service_1.eventService?.updateEvent(req?.params?.id, req?.body, userId);
        // console.log("Delete event from event ctrl:", result);
        if (result === null) {
            return res.status(400).json({
                success: false,
                message: "validation failed/empty body"
            });
        }
        if (result === undefined) {
            return res.status(403).json({
                success: false,
                message: "not the owner"
            });
        }
        if (result?.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "event not found"
            });
        }
        if (result?.rowCount === 1) {
            res.status(200).json({
                success: true,
                message: "Event updated successfully",
                data: result?.rows[0]
            });
        }
    }
    catch (err) {
        console.error("Update event error:", err);
        res.status(500).json({
            success: false,
            message: err?.message
        });
    }
};
// deleteEvent
const deleteEvent = async (req, res) => {
    try {
        const result = await event_service_1.eventService?.deleteEvent(req?.params?.id);
        if (result === null) {
            return res.status(404).json({
                success: false,
                message: "event not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null
        });
    }
    catch (err) {
        console.error("Delete event error:", err);
        res.status(500).json({
            success: false,
            message: err?.message
        });
    }
};
exports.eventController = {
    createEvent,
    getEvents,
    getEventById,
    deleteEvent,
    updateEvent
};
