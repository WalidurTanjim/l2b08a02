import dotenv from "dotenv";
import path from "path";

require('dotenv').config({ path: path.join(process.cwd(), '.env') });

const config = {
     PORT: process.env.PORT,
     CONNECTION_STRING: process.env.CONNECTION_STRING,
     JWT_SECRET: process.env.JWT_SECRET
}

export default config;
