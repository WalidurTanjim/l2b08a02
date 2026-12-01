import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import { Signup } from "../../types/signup";

// signup
const signup = async(payload: Signup) => {
     const { name, email, password, role } = payload;

     // hash password 
     const hashedPassword = await bcrypt.hash(password as string, 10);

     const result = await pool.query(`INSERT INTO users(name, email, password, role) VALUES($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, role]);
     // console.log("Result from auth srv:", result);

     return result;
}

export const authServices = {
     signup
}
