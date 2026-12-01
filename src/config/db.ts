import { Pool } from "pg";
import config from "./env";

const connectionString = config?.CONNECTION_STRING;

export const pool = new Pool({
     connectionString,
});

const initDB = async (): Promise<void> => {
     const client = await pool.connect();

     try {
          await client.query("BEGIN");

          await client.query(`
                    CREATE TABLE IF NOT EXISTS users(
                         id SERIAL PRIMARY KEY,
                         name VARCHAR(100) NOT NULL,
                         email VARCHAR(150) UNIQUE NOT NULL,
                         password TEXT NOT NULL,
                         role VARCHAR(20) NOT NULL DEFAULT 'attendee' CHECK (role IN('attendee', 'organizer')),
                         created_at TIMESTAMPTZ DEFAULT NOW(),
                         updated_at TIMESTAMPTZ DEFAULT NOW()
                    )
               `); 

          await client.query(`
                    CREATE TABLE IF NOT EXISTS events(
                         id SERIAL PRIMARY KEY,
                         title VARCHAR(300) NOT NULL,
                         description TEXT NOT NULL,
                         category VARCHAR(100) NOT NULL,
                         date TIMESTAMPTZ NOT NULL,
                         location VARCHAR(255) NOT NULL,
                         total_seats INT NOT NULL CHECK (total_seats > 0),
                         available_seats INT NOT NULL CHECK (available_seats >= 0 AND available_seats <= total_seats),
                         price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
                         organizer_id INT NOT NULL REFERENCES users(id),
                         created_at TIMESTAMPTZ DEFAULT NOW(),
                         updated_at TIMESTAMPTZ DEFAULT NOW()
                    )
               `);

          await client.query(`
                    CREATE TABLE IF NOT EXISTS bookings(
                         id SERIAL PRIMARY KEY,
                         event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
                         attendee_id INT NOT NULL REFERENCES users(id),
                         tickets_booked INT NOT NULL CHECK (tickets_booked > 0),
                         total_price NUMERIC(12, 2) NOT NULL CHECK (total_price >= 0),
                         status VARCHAR(20) NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
                         created_at TIMESTAMPTZ DEFAULT NOW(),
                         updated_at TIMESTAMPTZ DEFAULT NOW()
                    )
               `);

          await client.query("COMMIT");
          console.log("Table created successfully!");
     } catch (error) {
          await client.query("ROLLBACK");
          console.error("Database initialization failed:", error);
          throw error;
     } finally {
          client.release();
     }
};

export default initDB;