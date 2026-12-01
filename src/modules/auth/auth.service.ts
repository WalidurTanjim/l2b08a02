import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../../config/db";
import { Signup } from "../../types/signup";
import { Login } from "../../types/login";
import config from "../../config/env";

// signup
const signup = async(payload: Signup) => {
     const { name, email, password, role } = payload;

     // hash password 
     const hashedPassword = await bcrypt.hash(password as string, 10); 

     const result = await pool.query(`INSERT INTO users(name, email, password, role) VALUES($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, role]);
     // console.log("Result from auth srv:", result);

     return result;
}

// login
const login = async(payload: Login) => {
     const { email, password } = payload;

     const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);

     if(!result?.rows[0]) {
          return null
     }

     const user = result?.rows[0];

     const matchedPassword = await bcrypt.compare(password as string, user?.password);

     if(!matchedPassword) {
          return false;
     }
     // console.log("Result from auth srv:", result);

     const secret = config?.JWT_EXPIRES_IN;

     const token = jwt.sign({ id: user?.id, role: user?.role }, config?.JWT_SECRET as string, { expiresIn: "7d" });

     const { password: loginPassword, created_at, updated_at, ...safeUser} = user;

     return { token, user: safeUser };
}

export const authServices = {
     signup,
     login,
}
