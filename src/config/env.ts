import dotenv from "dotenv";
import path from "path";

require('dotenv').config({ path: path.join(process.cwd(), '.env') });

const config = {
     PORT: process.env.PORT
}

export default config;
