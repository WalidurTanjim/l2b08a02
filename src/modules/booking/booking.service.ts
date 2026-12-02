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

// getBookings
const getBookings = async (req_user_id: string) => {
     const id_number = Number(req_user_id);

     if (!req_user_id || Number.isNaN(id_number)) {
          return undefined;
     }

     const result = await pool.query(
          `SELECT * FROM bookings WHERE attendee_id = $1 ORDER BY created_at DESC`,
          [id_number]
     );

     if (result?.rows.length === 0) {
          return [];
     }

     const new_result = await Promise.all(
          result.rows.map(async (row) => {
               const { id, event_id, attendee_id, updated_at, ...rest } = row;

               const event = await pool.query(
                    `SELECT id, title, date, location FROM events WHERE id = $1`,
                    [event_id]
               );

               const eventData = event?.rows[0];

               return {
                    id,
                    event: {
                         id: eventData?.id,
                         title: eventData?.title,
                         date: eventData?.date,
                         location: eventData?.location,
                    },
                    ...rest,
               };
          })
     );

     console.log("new result:", new_result);
     return new_result;
};

// cancelBooking
const cancelBooking = async (booking_id: string, req_user_id: string) => {
     const booking_id_number = Number(booking_id);
     const req_user_id_number = Number(req_user_id);

     if (!booking_id || Number.isNaN(booking_id_number) || booking_id_number <= 0) {
          return "invalid_id";
     }

     if (!req_user_id || Number.isNaN(req_user_id_number)) {
          return undefined;
     }

     const booking_result = await pool.query(
          `SELECT * FROM bookings WHERE id = $1`,
          [booking_id_number]
     );

     if (booking_result?.rows.length === 0) {
          return null;
     }

     const booking = booking_result.rows[0];

     if (req_user_id_number !== booking.attendee_id) {
          return undefined;
     }

     if (booking.status === "cancelled") {
          return "conflict";
     }

     const event_result = await pool.query(
          `SELECT * FROM events WHERE id = $1`,
          [booking.event_id]
     );

     if (event_result?.rows.length === 0) {
          return null;
     }

     const event = event_result.rows[0];
     const eventTime = new Date(event.date).getTime();

     if (Number.isNaN(eventTime) || eventTime <= Date.now()) {
          return "date_passed";
     }

     const tickets_booked = Number(booking.tickets_booked);
     const available_seats = Number(event.available_seats);
     const new_available_seats = available_seats + tickets_booked;

     const booking_ca_result = await pool.query(
          `UPDATE bookings
           SET status = $1, updated_at = NOW()
           WHERE id = $2 AND attendee_id = $3
           RETURNING *`,
          ["cancelled", booking_id_number, req_user_id_number]
     );

     await pool.query(
          `UPDATE events
           SET available_seats = $1, updated_at = NOW()
           WHERE id = $2`,
          [new_available_seats, booking.event_id]
     );

     return booking_ca_result;
};

export const bookingService = {
     createBooking,
     getBookings,
     cancelBooking
}
