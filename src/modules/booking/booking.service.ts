import { pool } from "../../config/db";

// createBooking
const createBooking = async(event_id: string, tickets_booked: string, userId: string) => {
     const result = await pool.query(`SELECT * FROM events WHERE id=$1`, [event_id]);
     if(result?.rows.length === 0) {
          return null;
     }

     const event = result?.rows[0];

     if(event?.organizer_id === userId) {
          return undefined
     }

     const eventTime = new Date(event.date).getTime();
     if (Number.isNaN(eventTime) || eventTime <= Date.now()) {
          return "date_passed"
     }


     if(result?.rows[0]?.available_seats <= tickets_booked) {
          return "bad_request"
     }

     const new_available_seats = event?.available_seats - Number(tickets_booked);
     const total_price = event?.price * Number(tickets_booked);
     
     const event_result = await pool.query(`UPDATE events SET available_seats=$1 WHERE id=$2`, [new_available_seats, event_id]);
     // console.log("Event result from booking srv:", event_result?.rows);

     const booking_result = await pool.query(`INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price, status) VALUES($1, $2, $3, $4, $5) RETURNING *`, [event_id, userId, tickets_booked, total_price, "confirmed"]);

     return booking_result;

}

export const bookingService = {
     createBooking,
}
