import { pool } from "../../config/db";
import { Event } from "../../types/event";

// createEvent
const createEvent = async(id: string, payload: Event) => {
     const { title, description, category, date, location, total_seats, price } = payload;

     const user = await pool.query(`SELECT * FROM users WHERE id=$1`, [id]);
     if(user?.rows.length === 0) {
          return null;
     }
     const userId = await user?.rows[0]?.id;
     // console.log("User from event:", user);

     const result = await pool.query(`INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`, [title, description, category, date, location, total_seats, total_seats, price, userId]);
     console.log("Result from event srv:", result);

     return result;
}

// getEvents
const getEvents = async() => {
     const result = await pool.query(`SELECT * FROM events`);

     return result;
}

// getEventById
const getEventById = async(id: string) => {
     const result = await pool.query(`SELECT * FROM events WHERE id=$1`, [id]);
     // console.log("Result from event srv:", result);

     if(result?.rowCount === 0) {
          return null;
     }

     const userId = result?.rows[0]?.organizer_id;
     const user = await pool.query(`SELECT * FROM users WHERE id=$1`, [userId]);

     const { created_at, updated_at, ...rest } = result?.rows[0];

     
     const author = {
          id: user?.rows[0]?.id,
          name: user?.rows[0]?.name,
          email: user?.rows[0]?.email
     }

     return {
          ...rest,
          organizer: author,
          created_at,
          updated_at
     };
}

// deleteEvent
const deleteEvent = async(id: string) => {
     const result = await pool.query(`DELETE FROM events WHERE id=$1`, [id]);

     if(result?.rowCount === 0) {
          return null
     }

     return result 
}

export const eventService = {
     createEvent,
     getEvents,
     getEventById,
     deleteEvent,
}
